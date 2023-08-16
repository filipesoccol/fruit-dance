
import styles from '@/styles/Home.module.scss'
import { RefObject, useEffect, useState } from 'react';

interface Props {
    totalPoints: number
    dict: any
}

export default function Points({ totalPoints, dict }: Props) {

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
        <div className={styles.points}>{dict.points}: {currentPoints}</div>
    )
}