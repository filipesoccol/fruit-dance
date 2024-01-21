/** @type {import('next').NextConfig} */
const path = require('path')

const nextConfig = {
  reactStrictMode: false,
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
  },
  i18n: {
    locales: ['en', 'pt', 'jp', 'fr', 'es', 'hi'],
    defaultLocale: 'en'
  }
}

module.exports = nextConfig
