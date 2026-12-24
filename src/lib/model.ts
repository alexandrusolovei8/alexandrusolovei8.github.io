/**
 * The toy model behind the What-If miniature: a logistic regression with fixed
 * weights. For a linear model, the exact SHAP value of a feature (in log-odds)
 * is weight * (value - average), so the bars are real SHAP values, not a drawing.
 */
export type FeatureId = 'income' | 'amount' | 'years' | 'late'

export interface Feature {
  id: FeatureId
  min: number
  max: number
  step: number
  average: number
  weight: number
}

export const FEATURES: readonly Feature[] = [
  { id: 'income', min: 800, max: 5000, step: 100, average: 2200, weight: 0.0008 },
  { id: 'amount', min: 1000, max: 30000, step: 500, average: 9000, weight: -0.00009 },
  { id: 'years', min: 0, max: 25, step: 1, average: 6, weight: 0.07 },
  { id: 'late', min: 0, max: 6, step: 1, average: 1, weight: -0.62 },
]

const INTERCEPT = 0.85

export type Inputs = Record<FeatureId, number>

export const INITIAL_INPUTS: Inputs = { income: 2300, amount: 14000, years: 3, late: 2 }

export function predict(inputs: Inputs) {
  const contributions = FEATURES.map(({ id, weight, average }) => ({
    id,
    value: weight * (inputs[id] - average),
  }))
  const logOdds = contributions.reduce((sum, { value }) => sum + value, INTERCEPT)
  return { probability: 1 / (1 + Math.exp(-logOdds)), contributions }
}
