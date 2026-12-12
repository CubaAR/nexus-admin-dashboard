export const SHORTCUT_GROUPS = [
  {
    title: 'Global',
    items: [
      { keys: ['Ctrl', 'K'], label: 'Open command search' },
      { keys: ['?'], label: 'Toggle shortcuts guide' },
      { keys: ['Esc'], label: 'Close modal or palette' },
    ],
  },
  {
    title: 'Go to (G then key)',
    items: [
      { keys: ['G', 'O'], label: 'Overview' },
      { keys: ['G', 'A'], label: 'Analytics' },
      { keys: ['G', 'T'], label: 'Tasks' },
      { keys: ['G', 'R'], label: 'Orders' },
      { keys: ['G', 'L'], label: 'Audit Log' },
      { keys: ['G', 'S'], label: 'Settings' },
    ],
  },
  {
    title: 'Tables (Orders & Products)',
    items: [
      { keys: ['J', 'K'], label: 'Move active row down / up' },
      { keys: ['Enter'], label: 'Open row drawer / edit' },
      { keys: ['Esc'], label: 'Clear active row' },
    ],
  },
];
