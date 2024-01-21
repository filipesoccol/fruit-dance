import '@/styles/globals.scss'
import localFont from 'next/font/local'
// Font files can be colocated inside of `pages`
import type { AppProps } from 'next/app'
import Head from 'next/head'

const concert = localFont({
  src: '../fonts/ConcertOne-Regular.ttf',
  weight: '400 700',
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <main className={concert.className}>
      <Head>
        <title>fruit.dance - Juicy Game with Free Daily Challenges</title>
        <meta key='ogtitle' property="og:title" content='fruit.dance - Tasty Free Daily Puzzles ' />
        <meta key="description" name="description" content="Fruit Fusion Game for your Browser or Mobile! Combine Colorful Fruits and Score Points. It's Free and Addictive - Enjoy the Daily Puzzle." />
        <meta name="viewport" content='minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, user-scalable=no, viewport-fit=cover' />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="msapplication-TileColor" content="#ffffd1" />
        <meta name="theme-color" content="#ffffd1" />
        <link href="/favicon.ico" rel="rel icon" type="image/x-icon" />
        <meta
          property="og:description"
          name="description"
          content="Fruit Fusion Game for your Browser or Mobile! Combine Colorful Fruits and Score Points. It's Free and Addictive - Enjoy the Daily Puzzle."
          key="ogdescription"
        />
        <meta key='ogurl' property="og:url" content="https://fruit.dance" />
        <meta key='ogsitename' property="og:site_name" content="fruit.dance" />
        <meta key='ogimage' property="og:image" content="https://fruit.dance/android-chrome-192x192.png" />
        <meta key='ogtype' property="og:type" content="website" />
        <meta key='tsite' name="twitter:site" content="https://fruit.dance" />
        <meta key='ttitle' name="twitter:title" content="Fruit Dance - Tasty Daily Puzzles" />
        <meta key='tdescription' name="twitter:description" content="Fruit Fusion Game for your Browser or Mobile! Combine Colorful Fruits and Score Points. It's Free and Addictive - Enjoy the Daily Puzzle." />
        <meta key='tcard' name="twitter:card" content="https://fruit.dance/android-chrome-512x512.png" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-960128835"></script>
        <script async src="/gtag.js"></script>
        <meta key='tcreator' name="twitter:creator" content="@filipesoccol" />
        <meta name="robots" content="/robots.txt" />
        <link rel="canonical" />
      </Head>
      <Component {...pageProps} />
    </main>
  )
}
