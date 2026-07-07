import type { CompositionPrompt, GradeResult } from '../types';
import { COMPOSITION_PASS_SCORE } from '../data/compositions';
import { gradeLocally } from './localGrader';
import { useSettings, type GraderModel } from '../store/useSettings';

const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';

interface AiJson {
  score?: number;
  feedback?: string;
  corrected?: string;
}

function extractJson(text: string): AiJson | null {
  // レスポンス中の最初の { ... } を取り出してパースする
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
}

function buildSystemPrompt(): string {
  return [
    'あなたは中学生〜高校生向けの英語学習アプリの、やさしく的確な英作文採点者です。',
    'ユーザーが「和文英訳」に挑戦します。日本語のお題・模範解答・学習ポイントを踏まえ、',
    'ユーザーの英文を0〜100点で採点し、日本語で短く励ましながら添削してください。',
    '文法・語彙・自然さを見つつ、意味が伝わっていれば大きく減点しすぎないでください。',
    '出力は必ず次のJSONのみ（前後に余計な文章を付けない）:',
    '{"score": <0-100の整数>, "feedback": "<日本語の講評と直すべき点。80字程度>", "corrected": "<自然な英文の模範例1文>"}',
  ].join('\n');
}

function buildUserPrompt(prompt: CompositionPrompt, answer: string): string {
  return [
    `【お題(和文)】${prompt.japanese}`,
    `【模範解答例】${prompt.modelAnswers.join(' / ')}`,
    `【学習ポイント】${prompt.point}`,
    `【生徒の解答(英文)】${answer}`,
  ].join('\n');
}

export async function gradeWithAI(
  prompt: CompositionPrompt,
  answer: string,
  apiKey: string,
  model: GraderModel,
): Promise<GradeResult> {
  const res = await fetch(ANTHROPIC_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      // ブラウザから直接呼び出すための明示的オプトイン
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model,
      max_tokens: 1024,
      system: buildSystemPrompt(),
      messages: [{ role: 'user', content: buildUserPrompt(prompt, answer) }],
    }),
  });

  if (!res.ok) {
    let detail = `HTTP ${res.status}`;
    try {
      const err = await res.json();
      detail = err?.error?.message ?? detail;
    } catch {
      /* ignore */
    }
    throw new Error(detail);
  }

  const data = await res.json();
  const text: string = data?.content?.[0]?.text ?? '';
  const parsed = extractJson(text);
  if (!parsed || typeof parsed.score !== 'number') {
    throw new Error('採点結果を解釈できませんでした。');
  }

  const score = Math.max(0, Math.min(100, Math.round(parsed.score)));
  return {
    score,
    passed: score >= COMPOSITION_PASS_SCORE,
    feedback: parsed.feedback?.trim() || '採点が完了しました。',
    corrected: parsed.corrected?.trim() || prompt.modelAnswers[0],
    source: 'ai',
  };
}

/**
 * 設定に応じて採点する入口。
 * APIキーがあればAI採点を試み、失敗したらローカル採点にフォールバックする。
 * キーが無ければ最初からローカル(デモ)採点。
 */
export async function gradeComposition(
  prompt: CompositionPrompt,
  answer: string,
): Promise<GradeResult> {
  const { apiKey, model } = useSettings.getState();
  if (apiKey.trim().length === 0) {
    return gradeLocally(prompt, answer);
  }
  try {
    return await gradeWithAI(prompt, answer, apiKey.trim(), model);
  } catch (e) {
    const local = gradeLocally(prompt, answer);
    const reason = e instanceof Error ? e.message : '不明なエラー';
    return {
      ...local,
      feedback: `⚠️ AI採点に接続できず、デモ採点に切り替えました（${reason}）。\n${local.feedback}`,
    };
  }
}
