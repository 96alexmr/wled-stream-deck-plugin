export function colorSvg(r: number, g: number, b: number): string {
  const hex = [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
  return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 144"><rect width="144" height="144" rx="18" fill="%23${hex}"/></svg>`;
}
