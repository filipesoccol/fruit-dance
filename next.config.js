/** @type {import('next').NextConfig} */
const path = require('path')
const withSerwist = require("@serwist/next").default({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === 'development'
});

const nextConfig = {
  reactStrictMode: false,
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
  },
  i18n: {
    locales: ['en', 'pt', 'jp', 'fr', 'es', 'hi'],
    defaultLocale: 'en'
  },
}

module.exports = withSerwist(nextConfig);
