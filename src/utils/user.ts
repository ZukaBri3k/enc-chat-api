export function generateNumber(): string {
  const getRandomDigit = () => Math.floor(Math.random() * 10); // chiffre 0-9

  const part = () => `${getRandomDigit()}${getRandomDigit()}${getRandomDigit()}`;

  return `${part()}-${part()}-${part()}`;
}