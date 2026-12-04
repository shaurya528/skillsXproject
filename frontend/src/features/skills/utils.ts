// Do two lists hold the same skill ids, in any order?
export const sameIds = (a: string[], b: string[]) =>
  a.length === b.length && a.every((id) => b.includes(id));
