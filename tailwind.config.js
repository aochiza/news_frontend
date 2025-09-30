/** @type {import('tailwindcss').Config} */
export default {
  // Указывает Tailwind, где искать используемые CSS-классы
  content: [
    // сканирует корневой HTML-файл
    "./index.html", 
    //сканирует ВСЕ файлы в папке src/ с указанными расширениями
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}