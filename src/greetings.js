export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  fi: "Hei",
  es: "Hola",
  de: "Hallo",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
