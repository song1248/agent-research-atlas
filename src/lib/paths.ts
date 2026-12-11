const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '') => base + '/' + path.replace(/^\//, '');
export const noteUrl = (id: string, anchor?: string) =>
  url(`notes/${id}/`) + (anchor ? `#${anchor}` : '');
export const tagUrl = (id: string) => url(`tags/${id}/`);
