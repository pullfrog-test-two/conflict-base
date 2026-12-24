export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  ko: "안녕하세요",
  es: "Hola",
  de: "Hallo",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
