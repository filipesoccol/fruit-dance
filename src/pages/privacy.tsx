
import styles from '@/styles/Home.module.scss'
import Head from 'next/head'

interface Props {
    dict: any
    locale: string
}

export default function Home({ dict, locale }: Props) {

    return (
        <main className={styles.policy}>
            <Head>
                <title>{dict.SEO.title}</title>
                <meta key='ogtitle' property="og:title" content={dict.SEO.title} />
                <meta key="description" name="description" content={dict.SEO.description} />
                <meta
                    property="og:description"
                    name="description"
                    content={dict.SEO.description}
                    key="ogdescription"
                />
                <meta key='ttitle' name="twitter:title" content={dict.SEO.title} />
                <meta key='tdescription' name="twitter:description" content={dict.SEO.description} />
            </Head>
            <h1>{dict.title}</h1>
            <p>{dict.lastUpdate}</p>
            <hr />
            <p>{dict.intro}</p>
            <h3>{dict.header2}</h3>
            <ul>
                <li>{dict.list1}</li>
                <li>{dict.list2}</li>
                <li>{dict.list3}</li>
                <li>{dict.list4}</li>
            </ul>
            <h3>{dict.header3}</h3>
            <ul>
                <li>{dict.list1b}</li>
                <li>{dict.list2b}</li>
            </ul>
            <h3>{dict.header4}</h3>
            <ul>
                <li>{dict.list1c}</li>
                <li>{dict.list2c}</li>
            </ul>
            <h3>{dict.header5}</h3>
            <ul>
                <li>{dict.list1d}</li>
                <li>{dict.list2d}</li>
            </ul>
            <h3>{dict.header6}</h3>
            <p>{dict.list1e}</p>
            <h3>{dict.header7}</h3>
            <p>{dict.list1f}</p>
            <h3>{dict.header8}</h3>
            <p>{dict.par1g}</p>
            <ul>
                <li>{dict.list1g}</li>
                <li>{dict.list2g}</li>
                <li>{dict.list3g}</li>
            </ul>
            <h3>{dict.header9}</h3>
            <p>{dict.par1h}</p>
            <p>{dict.par2h}</p>
        </main >
    )
}

export async function getServerSideProps(context: any) {

    const dict = await import(`../dictionaries/${context.locale}`);

    return {
        props: {
            dict: dict.privacy,
            locale: context.locale
        }
    }
}