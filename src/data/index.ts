import { FEATURES_ADVANCED } from './featuresAdvanced';
import { FEATURES_CORE } from './featuresCore';
import { FEATURES_SOLID } from './featuresSolid';
import { FusionFeature, WorkspaceId } from './types';

export * from './types';
export * from './shortcutsAndViva';
export * from './vivaMenusAndMouse';

export const ALL_FEATURES: FusionFeature[] = [
  ...FEATURES_CORE,
  ...FEATURES_SOLID,
  ...FEATURES_ADVANCED,
];

export const TOTAL_VIVA_QA_COUNT = ALL_FEATURES.reduce(
  (sum, feat) => sum + feat.vivaQA.length,
  0
);

export const HIGH_YIELD_FEATURES = ALL_FEATURES.filter((f) => f.highYield);

export function getFeaturesByWorkspace(workspace: WorkspaceId): FusionFeature[] {
  return ALL_FEATURES.filter((f) => f.workspace === workspace);
}
