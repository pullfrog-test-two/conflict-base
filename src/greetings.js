export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  sv: "Hej",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
