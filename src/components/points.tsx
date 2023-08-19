'use client'

import styles from '@/styles/Home.module.scss'
import { RefObject, useEffect, useState } from 'react';

interface Props {
    bestPoints: number
    totalPoints: number
    communityPoints: number
    dict: any
}

export default function Points({ bestPoints, totalPoints, communityPoints, dict }: Props) {

    const [currentPoints, setCurrentPoints] = useState<number>(0);

    useEffect(() => {
        let timer = setTimeout(() => {
            setCurrentPoints((prev) => {
                if (Math.abs(prev - totalPoints) < 2) return totalPoints
                return Math.ceil(prev + ((totalPoints - prev) * 0.5))
            })
        }, 50)
        return () => {
            clearTimeout(timer); // Clear the timeout if the component unmounts or the effect is re-triggered
        };
    }, [totalPoints, currentPoints]);

    return (
        <div className={styles.points}>
            <div className={styles.community}>
                {dict.community}: {communityPoints}
            </div>
            <div
                className={styles.best}
                style={{ width: `${Math.min(100, Math.max(10, (bestPoints / communityPoints) * 100))}%` }}
            >
                {bestPoints}
            </div>
            <div
                className={styles.current}
                style={{ width: `${Math.min(100, Math.max(10, (currentPoints / Math.max(communityPoints, bestPoints) * 100)))}%` }}
            >
                {currentPoints}
            </div>
        </div >
    )
}