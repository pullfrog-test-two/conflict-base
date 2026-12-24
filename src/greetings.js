export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  it: "Ciao",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
