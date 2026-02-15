export const tabs = [
  { label: 'Button', count: 5, active: true },
  { label: 'Card', count: 8, active: false },
  { label: 'Input', count: 4, active: false },
  { label: 'Modal', count: 3, active: false },
  { label: 'Nav', count: null, active: false },
  { label: 'Toggle', count: null, active: false },
]

export const comparisons = {
  Button: {
    spec: {
      version: 'v2.4.1',
      label: 'Submit Order',
      styles: {
        padding: '12px 24px',
        fontSize: '14px',
        fontWeight: '500',
        background: '#0D0D0D',
        color: '#FCFCFA',
        borderRadius: '0',
      },
      meta: [
        'padding: 12px 24px',
        'font-size: 14px · weight: 500',
        'background: #0D0D0D',
      ],
    },
    production: {
      instances: '23 instances across 4 pages',
      label: 'Submit Order',
      styles: {
        padding: '16px 28px',
        fontSize: '16px',
        fontWeight: '600',
        background: '#3B82F6',
        color: '#FFFFFF',
        borderRadius: '8px',
      },
      annotations: [
        'padding: 16px 28px → drifted +4px',
        'font-size: 16px → should be 14px',
        'background: #3B82F6 → not a design token',
        'border-radius: 8px → should be 0',
      ],
    },
    fixBar: {
      severity: 'HIGH',
      description: '4 properties drifted · 23 instances · 4 pages affected',
    },
  },
  Card: {
    spec: {
      version: 'v2.4.1',
      label: 'Product Card',
      styles: {
        padding: '24px',
        fontSize: '16px',
        fontWeight: '500',
        background: '#FCFCFA',
        color: '#0D0D0D',
        borderRadius: '0',
      },
      meta: [
        'padding: 24px',
        'border: 1px solid #E5E5E5',
        'background: #FCFCFA',
      ],
    },
    production: {
      instances: '18 instances across 3 pages',
      label: 'Product Card',
      styles: {
        padding: '20px',
        fontSize: '16px',
        fontWeight: '500',
        background: '#FFFFFF',
        color: '#0D0D0D',
        borderRadius: '12px',
      },
      annotations: [
        'padding: 20px → should be 24px',
        'background: #FFFFFF → should be #FCFCFA',
        'border-radius: 12px → should be 0',
      ],
    },
    fixBar: {
      severity: 'MEDIUM',
      description: '3 properties drifted · 18 instances · 3 pages affected',
    },
  },
  Input: {
    spec: {
      version: 'v2.4.1',
      label: 'Text Input',
      styles: {
        padding: '10px 12px',
        fontSize: '14px',
        fontWeight: '400',
        background: '#FCFCFA',
        color: '#0D0D0D',
        borderRadius: '0',
      },
      meta: [
        'padding: 10px 12px',
        'border: 1px solid #E5E5E5',
        'font-size: 14px · weight: 400',
      ],
    },
    production: {
      instances: '31 instances across 5 pages',
      label: 'Text Input',
      styles: {
        padding: '12px 16px',
        fontSize: '14px',
        fontWeight: '400',
        background: '#FFFFFF',
        color: '#0D0D0D',
        borderRadius: '6px',
      },
      annotations: [
        'padding: 12px 16px → drifted +2/+4px',
        'background: #FFFFFF → should be #FCFCFA',
        'border-radius: 6px → should be 0',
      ],
    },
    fixBar: {
      severity: 'LOW',
      description: '3 properties drifted · 31 instances · 5 pages affected',
    },
  },
  Modal: {
    spec: {
      version: 'v2.4.1',
      label: 'Confirm Dialog',
      styles: {
        padding: '32px',
        fontSize: '18px',
        fontWeight: '600',
        background: '#FCFCFA',
        color: '#0D0D0D',
        borderRadius: '0',
      },
      meta: [
        'padding: 32px',
        'max-width: 480px',
        'background: #FCFCFA',
      ],
    },
    production: {
      instances: '12 instances across 6 pages',
      label: 'Confirm Dialog',
      styles: {
        padding: '24px',
        fontSize: '18px',
        fontWeight: '600',
        background: '#FFFFFF',
        color: '#0D0D0D',
        borderRadius: '16px',
      },
      annotations: [
        'padding: 24px → should be 32px',
        'border-radius: 16px → should be 0',
        'background: #FFFFFF → should be #FCFCFA',
      ],
    },
    fixBar: {
      severity: 'MEDIUM',
      description: '3 properties drifted · 12 instances · 6 pages affected',
    },
  },
}
