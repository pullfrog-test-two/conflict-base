export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  es: "Hola",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
