import LeafCreature from './LeafCreature';
import FlameCreature from './FlameCreature';
import AquaCreature from './AquaCreature';
import SparkCreature from './SparkCreature';

interface Props {
  element: 'leaf' | 'flame' | 'aqua' | 'spark';
  stage: number; // 0〜3
  size: number;
}

const COMPONENTS = {
  leaf: LeafCreature,
  flame: FlameCreature,
  aqua: AquaCreature,
  spark: SparkCreature,
};

export default function CreatureIllustration({ element, stage, size }: Props) {
  const Component = COMPONENTS[element];
  return <Component stage={stage} size={size} />;
}
