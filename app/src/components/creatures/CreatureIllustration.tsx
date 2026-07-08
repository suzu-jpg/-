import LeafCreature from './LeafCreature';
import FlameCreature from './FlameCreature';
import AquaCreature from './AquaCreature';
import SparkCreature from './SparkCreature';
import type { EvolutionBranch } from '../../types';

interface Props {
  element: 'leaf' | 'flame' | 'aqua' | 'spark';
  stage: number; // 0〜3
  size: number;
  branch?: EvolutionBranch; // stage3(最終進化)の分岐先。未指定時はcool扱い
}

const COMPONENTS = {
  leaf: LeafCreature,
  flame: FlameCreature,
  aqua: AquaCreature,
  spark: SparkCreature,
};

export default function CreatureIllustration({ element, stage, size, branch }: Props) {
  const Component = COMPONENTS[element];
  return <Component stage={stage} size={size} branch={branch} />;
}
