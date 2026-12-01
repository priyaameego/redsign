import { DetailedTrainingModule } from './types';
import { FUNCTIONAL_MODULES } from './functionalModules';
import { TECHNICAL_MODULES } from './technicalModules';

export * from './types';
export { FUNCTIONAL_MODULES } from './functionalModules';
export { TECHNICAL_MODULES } from './technicalModules';

export const DETAILED_TRAINING_MAP: Record<string, DetailedTrainingModule> = {
  ...FUNCTIONAL_MODULES,
  ...TECHNICAL_MODULES
};

export const ALL_TRAINING_MODULES: DetailedTrainingModule[] = Object.values(DETAILED_TRAINING_MAP);

export const getTrainingBySlug = (slugOrId: string | number | undefined): DetailedTrainingModule | undefined => {
  if (slugOrId === undefined || slugOrId === null) return undefined;
  const raw = String(slugOrId).toLowerCase().trim();
  if (!raw) return undefined;

  const clean = raw.replace(/-training$/, '');
  const withSap = clean.startsWith('sap-') ? clean : `sap-${clean}`;
  const withoutSap = clean.replace(/^sap-/, '');

  // 1. Direct map lookup
  if (DETAILED_TRAINING_MAP[clean]) return DETAILED_TRAINING_MAP[clean];
  if (DETAILED_TRAINING_MAP[withSap]) return DETAILED_TRAINING_MAP[withSap];
  if (DETAILED_TRAINING_MAP[raw]) return DETAILED_TRAINING_MAP[raw];

  // 2. Numeric ID lookup
  const parsedId = parseInt(raw, 10);
  if (!isNaN(parsedId)) {
    const byId = ALL_TRAINING_MODULES.find((m) => m.id === parsedId);
    if (byId) return byId;
  }

  // 3. Match against slug, code, or short code
  return ALL_TRAINING_MODULES.find((m) => {
    const mSlug = m.slug.toLowerCase();
    const mCode = m.code.toLowerCase();
    const mCleanCode = mCode.replace(/[^a-z0-9]/g, '-');
    const mShortCode = mCode.replace(/^sap-/, '').replace(/[^a-z0-9]/g, '-');

    return (
      mSlug === clean ||
      mSlug === withSap ||
      mSlug === raw ||
      mCode === clean ||
      mCode === withSap ||
      mCleanCode === clean ||
      mCleanCode === withSap ||
      mShortCode === clean ||
      mShortCode === withoutSap
    );
  });
};

export const getTrainingById = (id: number): DetailedTrainingModule | undefined => {
  return ALL_TRAINING_MODULES.find((m) => m.id === id);
};
