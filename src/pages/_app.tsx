import '@/styles/globals.scss'
import localFont from 'next/font/local'
// Font files can be colocated inside of `pages`
import type { AppProps } from 'next/app'
import Head from 'next/head'

const concert = localFont({ src: '../fonts/ConcertOne-Regular.ttf' })

export default function App({ Component, pageProps }: AppProps) {
  return (
    <main className={concert.className}>
      <Head>
        <title>fruit.dance</title>
        <meta name="description" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="msapplication-TileColor" content="#ffffd1" />
        <meta name="theme-color" content="#ffffd1" />
      </Head>
      <Component {...pageProps} />
    </main>
  )
}
