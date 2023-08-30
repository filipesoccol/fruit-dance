import Button from '@/components/button'
import styles from '@/styles/Home.module.scss'
import Head from 'next/head'
import { useRouter } from 'next/router'

interface Props {
    dict: any
    locale: string
}

export default function NotFound({ dict, locale }: Props) {

    const title = '404 - Page Not Found'
    const description = 'Oops! It looks like you\'ve wandered into uncharted territory.'

    const router = useRouter()

    return (
        <main className={styles.policy}>
            <Head>
                <title>{title}</title>
                <meta key='ogtitle' property="og:title" content={title} />
                <meta key="description" name="description" content={description} />
                <meta
                    property="og:description"
                    name="description"
                    content={description}
                    key="ogdescription"
                />
                <meta key='ttitle' name="twitter:title" content={title} />
                <meta key='tdescription' name="twitter:description" content={description} />
            </Head>
            <h1>{title}</h1>
            <p>{description}</p>
            <Button onClick={() => router.push('/')}>Back to game</Button>
            <h3></h3>
            <p>🍹🍍🍇🥭🍌</p>
        </main >
    )
}