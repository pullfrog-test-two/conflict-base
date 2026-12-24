export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  es: "Hola",
  de: "Hallo",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
