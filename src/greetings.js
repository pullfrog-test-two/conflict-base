export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  ko: "안녕하세요",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
