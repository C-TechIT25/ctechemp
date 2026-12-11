// Normalize pasted list markers and spacing for jsPDF's built-in Helvetica.
// Keep words and line breaks intact; unsupported spacing characters can make
// an entire PDF line render with incorrect character widths.
export const normalizePdfText = (value) => String(value ?? '')
  .replace(/\r\n?/g, '\n')
  .replace(/[\u2028\u2029]/g, '\n')
  .replace(/[\t\u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]/g, ' ')
  .replace(/[\u200b-\u200d\u2060\ufeff]/g, '')
  .replace(/[\u2018\u2019]/g, "'")
  .replace(/[\u201c\u201d]/g, '"')
  .replace(/[\u2010-\u2015\u2212]/g, '-')
  .replace(/[\u2022\u2023\u2043\u25aa\u25ab\u25cf\u25e6\uf0b7\uf0a7]/g, '-')
  .replace(/[ ]{2,}/g, ' ')
  .trim();
