export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  fi: "Hei",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
