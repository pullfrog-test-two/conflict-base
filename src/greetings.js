export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  pt: "Olá",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
