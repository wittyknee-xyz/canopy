export const metrics = [
  { label: 'HEALTH SCORE', value: '87', accent: false, orangeBorder: true },
  { label: 'OPEN ISSUES', value: '7', accent: true, orangeBorder: false },
  { label: 'AUTO-FIXABLE', value: '4', accent: false, orangeBorder: false },
  { label: 'COMPONENTS', value: '142', accent: false, orangeBorder: false },
]

export const issues = [
  {
    id: 1,
    severity: 'orange',
    title: 'Button background color drift on checkout',
    meta: 'Color · 3 instances · Checkout team',
    actions: ['Auto-fix', 'Show diff'],
  },
  {
    id: 2,
    severity: 'black',
    title: 'Spacing inconsistency in card component',
    meta: 'Spacing · 8 instances · Multiple teams',
    actions: ['Auto-fix', 'Assign'],
  },
]

export const healthTrend = [
  { height: 40, fill: '#D4D4D4' },
  { height: 48, fill: '#D4D4D4' },
  { height: 44, fill: '#999999' },
  { height: 52, fill: '#999999' },
  { height: 56, fill: '#999999' },
  { height: 60, fill: '#666666' },
  { height: 64, fill: '#666666' },
  { height: 70, fill: '#666666' },
  { height: 76, fill: '#333333' },
  { height: 80, fill: '#333333' },
  { height: 84, fill: '#0D0D0D' },
  { height: 88, fill: '#0D0D0D' },
]

export const categories = [
  { label: 'Color', value: '94', accent: false },
  { label: 'Typography', value: '88', accent: false },
  { label: 'Spacing', value: '76', accent: true },
  { label: 'Components', value: '62', accent: true },
]
