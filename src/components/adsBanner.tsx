import { useEffect, useRef } from 'react'
import styles from '@/styles/Home.module.scss'

interface Props {
    adkey: string,
    width: number,
    height: number
}

export default function AdsBanner({ adkey, width, height }: Props): JSX.Element {

    const banner = useRef<HTMLDivElement>(null)

    const atOptions = {
        key: adkey,
        format: 'iframe',
        height,
        width,
        params: {},
    }
    useEffect(() => {
        if (banner.current && !banner.current.firstChild) {
            const conf = document.createElement('script')
            const script = document.createElement('script')
            script.type = 'text/javascript'
            script.src = `//www.profitablecreativeformat.com/${adkey}/invoke.js`
            conf.innerHTML = `atOptions = ${JSON.stringify(atOptions)}`

            banner.current.append(conf)
            banner.current.append(script)
        }
    }, [banner])
    return <div className={styles.banner} ref={banner}></div>
}