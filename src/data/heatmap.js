export const categories = [
  {
    label: 'INPUTS',
    cells: [
      { name: 'Button', count: '1,284', intensity: 'heavy', fill: '#0D0D0D', textColor: '#FCFCFA' },
      { name: 'Input', count: '943', intensity: 'heavy', fill: '#0D0D0D', textColor: '#FCFCFA' },
      { name: 'Select', count: '672', intensity: 'medium-heavy', fill: '#333333', textColor: '#FCFCFA' },
      { name: 'Checkbox', count: '401', intensity: 'medium', fill: '#999999', textColor: '#FCFCFA' },
      { name: 'Toggle', count: '318', intensity: 'overridden', fill: '#E07A35', textColor: '#FCFCFA', warning: true },
      { name: 'Radio', count: '87', intensity: 'light', fill: '#D4D4D4', textColor: '#666666' },
      { name: 'Textarea', count: '64', intensity: 'light', fill: '#D4D4D4', textColor: '#666666' },
      { name: 'Slider', count: '0', intensity: 'unused', fill: '#F0F0F0', textColor: '#999999' },
    ],
  },
  {
    label: 'LAYOUT',
    cells: [
      { name: 'Card', count: '1,102', intensity: 'heavy', fill: '#0D0D0D', textColor: '#FCFCFA' },
      { name: 'Modal', count: '456', intensity: 'overridden', fill: '#E07A35', textColor: '#FCFCFA', warning: true },
      { name: 'Grid', count: '589', intensity: 'medium-heavy', fill: '#333333', textColor: '#FCFCFA' },
      { name: 'Stack', count: '312', intensity: 'medium', fill: '#999999', textColor: '#FCFCFA' },
      { name: 'Divider', count: '148', intensity: 'light', fill: '#D4D4D4', textColor: '#666666' },
      { name: 'Accordion', count: '0', intensity: 'unused', fill: '#F0F0F0', textColor: '#999999' },
    ],
  },
  {
    label: 'NAVIGATION',
    cells: [
      { name: 'Nav Bar', count: '892', intensity: 'heavy', fill: '#0D0D0D', textColor: '#FCFCFA' },
      { name: 'Tabs', count: '534', intensity: 'medium-heavy', fill: '#333333', textColor: '#FCFCFA' },
      { name: 'Breadcrumb', count: '201', intensity: 'overridden', fill: '#E07A35', textColor: '#FCFCFA', warning: true },
      { name: 'Sidebar', count: '56', intensity: 'light', fill: '#D4D4D4', textColor: '#666666' },
      { name: 'Pagination', count: '0', intensity: 'unused', fill: '#F0F0F0', textColor: '#999999' },
    ],
  },
]

export const legend = [
  { label: 'Heavy', color: '#0D0D0D' },
  { label: 'Medium', color: '#999999' },
  { label: 'Light', color: '#D4D4D4' },
  { label: 'Unused', color: '#F0F0F0' },
  { label: 'Overridden', color: '#E07A35' },
]

export const detailData = {
  Button: {
    name: 'Button',
    instances: '1,284 instances',
    badge: 'HEAVY USE',
    badgeBg: '#0D0D0D',
    usage: [
      { page: 'Checkout', count: '342', dimmed: false },
      { page: 'Dashboard', count: '289', dimmed: false },
      { page: 'Settings', count: '198', dimmed: false },
      { page: 'Profile', count: '124', dimmed: true },
      { page: '+4 more pages', count: '331', dimmed: true },
    ],
    rogues: {
      count: '12 found',
      items: [
        { name: 'Custom submit button', path: 'checkout/components/SubmitBtn.tsx', accent: true },
        { name: 'Hardcoded CTA button', path: 'landing/hero/HeroAction.tsx', accent: true },
        { name: 'Inline delete action', path: 'settings/account/DeleteBtn.tsx', accent: false },
      ],
    },
  },
  Input: {
    name: 'Input',
    instances: '943 instances',
    badge: 'HEAVY USE',
    badgeBg: '#0D0D0D',
    usage: [
      { page: 'Settings', count: '287', dimmed: false },
      { page: 'Checkout', count: '234', dimmed: false },
      { page: 'Profile', count: '189', dimmed: false },
      { page: 'Auth', count: '143', dimmed: true },
      { page: '+2 more pages', count: '90', dimmed: true },
    ],
    rogues: {
      count: '5 found',
      items: [
        { name: 'Custom search field', path: 'search/SearchInput.tsx', accent: true },
        { name: 'Inline edit input', path: 'table/EditableCell.tsx', accent: true },
      ],
    },
  },
  Toggle: {
    name: 'Toggle',
    instances: '318 instances',
    badge: 'OVERRIDDEN',
    badgeBg: '#E07A35',
    usage: [
      { page: 'Settings', count: '142', dimmed: false },
      { page: 'Dashboard', count: '89', dimmed: false },
      { page: 'Profile', count: '56', dimmed: true },
      { page: '+1 more page', count: '31', dimmed: true },
    ],
    rogues: {
      count: '8 found',
      items: [
        { name: 'Custom dark mode toggle', path: 'theme/DarkModeSwitch.tsx', accent: true },
        { name: 'Feature flag toggle', path: 'admin/FeatureToggle.tsx', accent: true },
        { name: 'Notification toggle', path: 'settings/NotifSwitch.tsx', accent: false },
      ],
    },
  },
  Card: {
    name: 'Card',
    instances: '1,102 instances',
    badge: 'HEAVY USE',
    badgeBg: '#0D0D0D',
    usage: [
      { page: 'Dashboard', count: '345', dimmed: false },
      { page: 'Checkout', count: '278', dimmed: false },
      { page: 'Settings', count: '201', dimmed: false },
      { page: 'Profile', count: '156', dimmed: true },
      { page: '+3 more pages', count: '122', dimmed: true },
    ],
    rogues: {
      count: '6 found',
      items: [
        { name: 'Custom pricing card', path: 'pricing/PriceCard.tsx', accent: true },
        { name: 'Feature highlight card', path: 'landing/FeatureCard.tsx', accent: true },
      ],
    },
  },
  Modal: {
    name: 'Modal',
    instances: '456 instances',
    badge: 'OVERRIDDEN',
    badgeBg: '#E07A35',
    usage: [
      { page: 'Checkout', count: '134', dimmed: false },
      { page: 'Settings', count: '112', dimmed: false },
      { page: 'Dashboard', count: '89', dimmed: false },
      { page: '+3 more pages', count: '121', dimmed: true },
    ],
    rogues: {
      count: '4 found',
      items: [
        { name: 'Custom confirm dialog', path: 'shared/ConfirmModal.tsx', accent: true },
        { name: 'Image preview modal', path: 'gallery/PreviewModal.tsx', accent: true },
      ],
    },
  },
  Breadcrumb: {
    name: 'Breadcrumb',
    instances: '201 instances',
    badge: 'OVERRIDDEN',
    badgeBg: '#E07A35',
    usage: [
      { page: 'Settings', count: '67', dimmed: false },
      { page: 'Dashboard', count: '54', dimmed: false },
      { page: 'Profile', count: '42', dimmed: true },
      { page: '+2 more pages', count: '38', dimmed: true },
    ],
    rogues: {
      count: '3 found',
      items: [
        { name: 'Custom breadcrumb', path: 'nav/CustomBreadcrumb.tsx', accent: true },
        { name: 'Dynamic trail', path: 'routing/DynTrail.tsx', accent: false },
      ],
    },
  },
}
