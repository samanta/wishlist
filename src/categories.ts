// The colour is used for the tape, the highlighter and the filter button.
// To add a category, add a line here and use its key in a wish.
export const categories = {
  home: { label: 'Home', color: '#ffd873' },
  cute: { label: 'Cute things', color: '#f8b9b6' },
  wear: { label: 'To wear', color: '#e3c3dd' },
  do: { label: 'To do', color: '#b9d3d6' },
  read: { label: 'To read', color: '#c9dcb0' },
} as const;

export type Category = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as [Category, ...Category[]];
