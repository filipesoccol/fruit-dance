
import styles from '@/styles/Home.module.scss'
import { useEffect, useState } from 'react';

interface Props {
    totalLifes: number
}

export default function Lifes({ totalLifes }: Props) {

    return (
        <div className={styles.lifes}>{
            new Array(6).fill('🧡').map((e, idx) => (
                <div key={idx} className={totalLifes - 1 < idx ? styles.lifesLost : ''}>{e}</div>
            )).reverse()
        }</div>
    )
}