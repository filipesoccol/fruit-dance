import styles from '@/styles/Modal.module.scss'
import Button from './button'
import { useEffect, useState } from 'react'
import AdsBanner from './adsBanner'

interface Props {
    points: number
    reset: () => void
    submit: () => void
    dict: any
}

export default function HarvestFinishedModal({ points, reset, submit, dict }: Props) {

    const [visible, setVisible] = useState<boolean>(false)

    useEffect(() => {
        setTimeout(() => setVisible(true), 50)
        // @ts-ignore
        gtag('event', 'conversion', { 'send_to': 'AW-960128835/aq_UCLa8pv8YEMPO6ckD' });
    }, [])

    return (
        <div className={`${styles.modal} ${visible ? styles.visible : ''}`}>
            <div className={styles.regrow}>{dict.gameover.title}</div>
            <div>{dict.gameover.best} {points}</div>
            <div className={styles.buttonHolder}>
                <Button onClick={reset}>{dict.gameover.tryagain}</Button>
                <Button onClick={submit}>{dict.gameover.tweet}</Button>
            </div>
        </div>
    )
}