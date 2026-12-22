export function pages(text, count) {
  if (!text.trim()) throw Error('Enter page numbers, for example 1, 3-5.');
  const indexes = [];
  for (const token of text.split(',')) {
    const match = token.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) throw Error('Use comma-separated pages or ranges, such as 1, 3-5.');
    const first = Number(match[1]),
      last = Number(match[2] ?? first);
    if (first < 1 || last > count || first > last)
      throw Error('Use increasing ranges within pages 1 to ' + count + '.');
    if (indexes.length + last - first + 1 > 500) throw Error('Choose up to 500 pages at a time.');
    for (let i = first; i <= last; i++) indexes.push(i - 1);
  }
  return indexes;
}
export const alphabets = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  special: '!@#$%^&*()-_=+[]{};:,.?/',
};
export function password(length, keys) {
  if (!Number.isInteger(length) || length < 12 || length > 64)
    throw Error('Choose a length between 12 and 64.');
  if (!keys.length) throw Error('Select at least one character type.');
  const sets = keys.map((key) => alphabets[key]);
  const pool = sets.join('');
  const limit = Math.floor(256 / pool.length) * pool.length;
  for (;;) {
    let result = '';
    while (result.length < length) {
      for (const byte of crypto.getRandomValues(new Uint8Array(length))) {
        if (byte < limit) result += pool[byte % pool.length];
        if (result.length === length) break;
      }
    }
    if (sets.every((set) => [...result].some((c) => set.includes(c)))) return result;
  }
}
export function resized(w, h, width) {
  if (!Number.isInteger(width) || width < 1 || width > 8192)
    throw Error('Choose a width between 1 and 8,192 pixels.');
  const height = Math.max(1, Math.round((width * h) / w));
  if (height > 8192 || width * height > 25000000)
    throw Error('The result would be too large. Try a smaller width.');
  return [width, height];
}
export function records(rows) {
  const [header, ...data] = rows;
  if (!header?.length || !data.length)
    throw Error('Include a header row and at least one data row.');
  const keys = header.map((k) => k.trim());
  if (keys.some((k) => !k) || new Set(keys).size !== keys.length)
    throw Error('Every column needs a unique, nonempty heading.');
  return data.map((row, i) => {
    if (row.length !== keys.length)
      throw Error('Row ' + (i + 2) + ' has a different number of columns than the header.');
    return Object.fromEntries(keys.map((k, i) => [k, row[i]]));
  });
}
