// Central export combining all cases
import { CASES } from './cases';
import { CASES_PART2 } from './cases2';
import { TUTORIAL_STEPS, TOOL_EXPLANATIONS } from './cases';

export const ALL_CASES = [...CASES, ...CASES_PART2];

// Convenience lookup
export const getCaseById = (id) => ALL_CASES.find((c) => c.id === id) || null;

export { TUTORIAL_STEPS, TOOL_EXPLANATIONS };
