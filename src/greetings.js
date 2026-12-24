export const greetings = {
  en: "Hello",
  fr: "Bonjour",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
