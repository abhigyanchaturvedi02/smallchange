// A set of yes-or-no answers packed into a few characters, so a friend can play against yours from a link.

const letters = "abcdefghijklmnopqrstuvwxyz234567";
export function packAnswers(answers: boolean[]): string {
  let out = "";
  for (let i = 0; i < answers.length; i += 5) out += letters[answers.slice(i, i + 5).reduce((sum, yes, j) => sum + (yes ? 1 << j : 0), 0)];
  return out;
}
export function readAnswers(text: string, count: number): boolean[] | null {
  if (text.length !== Math.ceil(count / 5) || [...text].some((c) => !letters.includes(c))) return null;
  const all = [...text].flatMap((c) => Array.from({ length: 5 }, (_, j) => (letters.indexOf(c) & (1 << j)) !== 0));
  return all.slice(count).some(Boolean) ? null : all.slice(0, count);
}
export const agreed = (a: boolean[], b: boolean[]) => a.filter((yes, i) => yes === b[i]).length;
