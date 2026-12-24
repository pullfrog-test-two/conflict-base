export const greetings = {
  en: "Hello",
  fr: "Bonjour",
  ja: "こんにちは",
};

export function greet(language, name) {
  return `${greetings[language]}, ${name}!`;
}
