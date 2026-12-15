// The colour is used for the tape, the highlighter and the filter button.
// To add a category, add a line here and use its key in a wish.
export const categories = {
  home: { label: 'Home', color: '#ffd873' },
  kitchen: { label: 'Kitchen', color: '#f8b9b6' },
  dog: { label: 'Dog', color: '#c9d99c' },
  wear: { label: 'To wear', color: '#e3c3dd' },
  together: { label: 'Together', color: '#f2a58e' },
  learn: { label: 'To learn', color: '#b9d3d6' },
  projects: { label: 'Projects', color: '#f7c299' },
} as const;

export type Category = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as [Category, ...Category[]];
