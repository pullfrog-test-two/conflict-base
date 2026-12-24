export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  sv: "Hej",
  es: "Hola",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
