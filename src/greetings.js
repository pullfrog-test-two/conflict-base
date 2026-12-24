export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  nl: "Hallo",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
