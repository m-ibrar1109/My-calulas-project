export interface PresetExample {
  id: string;
  category: string;
  title: string;
  expr: string;
  target: string;
  type: 'two-sided' | 'left' | 'right';
  description: string;
}

export const PRESET_EXAMPLES: PresetExample[] = [
  {
    id: 'factoring-1',
    category: 'Factoring (0/0)',
    title: 'Difference of Squares Cancellation',
    expr: '(x^2 - 4) / (x - 2)',
    target: '2',
    type: 'two-sided',
    description: 'Direct substitution yields 0/0. Factoring the numerator as (x-2)(x+2) allows cancellation of the common factor.'
  },
  {
    id: 'rationalization-1',
    category: 'Rationalization (0/0)',
    title: 'Square Root Conjugate',
    expr: '(sqrt(x + 9) - 3) / x',
    target: '0',
    type: 'two-sided',
    description: 'Multiply numerator and denominator by the conjugate (sqrt(x + 9) + 3) to eliminate the radical in the numerator.'
  },
  {
    id: 'trig-1',
    category: 'Trig Identity (0/0)',
    title: 'Special Trigonometric Limit',
    expr: 'sin(5*x) / (2*x)',
    target: '0',
    type: 'two-sided',
    description: 'Uses the standard limit lim_{theta->0} sin(theta)/theta = 1 with a constant scaling factor.'
  },
  {
    id: 'jump-1',
    category: 'Jump Discontinuity',
    title: 'Signum Function (Absolute Value)',
    expr: 'abs(x) / x',
    target: '0',
    type: 'two-sided',
    description: 'Left-hand limit is -1 and right-hand limit is +1. Because they disagree, the two-sided limit DNE.'
  },
  {
    id: 'infinite-1',
    category: 'Infinite Discontinuity',
    title: 'Vertical Asymptote (Even Power)',
    expr: '1 / ((x - 3)^2)',
    target: '3',
    type: 'two-sided',
    description: 'As x approaches 3 from either side, the denominator approaches 0+ while numerator is positive (+inf).'
  },
  {
    id: 'infinite-2',
    category: 'Infinite Discontinuity',
    title: 'One-Sided Infinite Limit',
    expr: '1 / (x - 3)',
    target: '3',
    type: 'right',
    description: 'Approaching from the right (3+) gives +infinity, while from the left (3-) gives -infinity.'
  },
  {
    id: 'infinity-poly',
    category: 'Limit at Infinity (∞/∞)',
    title: 'Rational Function Degrees',
    expr: '(4*x^3 - 2*x + 1) / (7*x^3 + 5)',
    target: 'Infinity',
    type: 'two-sided',
    description: 'Divide every term by x^3 (the highest power in denominator) to find the ratio of leading coefficients (4/7).'
  },
  {
    id: 'indeterminate-power',
    category: 'Indeterminate Power (1^∞)',
    title: 'Euler Number Exponential Form',
    expr: '(1 + 2/x)^x',
    target: 'Infinity',
    type: 'two-sided',
    description: 'Classic limit leading to e^2 via exponentiation and natural logarithm transformation.'
  }
];
