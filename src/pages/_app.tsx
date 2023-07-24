import '@/styles/globals.scss'
import { Ropa_Sans, Concert_One } from 'next/font/google'
import type { AppProps } from 'next/app'

// If loading a variable font, you don't need to specify the font weight
const ropa = Ropa_Sans({ weight: ['400'], subsets: ['latin'] })
const concert = Concert_One({ weight: ['400'], subsets: ['latin'] })

export default function App({ Component, pageProps }: AppProps) {
  return (
    <main className={ropa.className + ' ' + concert.className}>
      <Component {...pageProps} />
    </main>
  )
}
