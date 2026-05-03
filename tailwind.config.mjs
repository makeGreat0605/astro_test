/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        hospital: {
          primary: '#C8B6A6', // 베이지
          secondary: '#8D7B68', // 브라운 그레이
          accent: '#F1DEC9', // 라이트 크림
          bg: '#F9F8F7', // 오프 화이트
          dark: '#3A3A3A', // 텍스트 컬러
          gold: '#B59F84', // 포인트 골드
        },
      },
      fontFamily: {
        sans: ['"Pretendard"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
