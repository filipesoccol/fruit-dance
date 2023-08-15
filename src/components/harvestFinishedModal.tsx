import styles from '@/styles/Modal.module.scss'
import Button from './button'
import { useEffect, useState } from 'react'

interface Props {
    points: number
    reset: () => void
    submit: () => void
}

export default function HarvestFinishedModal({ points, reset, submit }: Props) {

    const [visible, setVisible] = useState<boolean>(false)

    useEffect(() => {
        setTimeout(() => setVisible(true), 50)
    }, [])

    return (
        <div className={`${styles.modal} ${visible ? styles.visible : ''}`}>
            <div className={styles.regrow}>HARVEST FINISHED!</div>
            <div>Today best score: {points}</div>
            <div className={styles.buttonHolder}>
                <Button onClick={reset}>Try Again</Button>
                <Button onClick={submit}>Tweet Best Score</Button>
            </div>
        </div>
    )
}