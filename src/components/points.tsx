'use client'

import styles from '@/styles/Home.module.scss'
import { MutableRefObject, useEffect, useRef } from 'react';

interface Props {
    bestPoints: number
    totalPoints: number
    communityPoints: number
    dict: any
}

export default function Points({ bestPoints, totalPoints, communityPoints, dict }: Props) {

    // const [currentPoints, setCurrentPoints] = useState<number>(0);
    const points = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // let timer = setTimeout(() => {
        //     setCurrentPoints((prev) => {
        //         if (Math.abs(prev - totalPoints) < 2) return totalPoints
        //         return Math.ceil(prev + ((totalPoints - prev) * 0.5))
        //     })
        // }, 50)
        // return () => {
        //     clearTimeout(timer); // Clear the timeout if the component unmounts or the effect is re-triggered
        // };
        if (!points.current) return
        const prev = Number(points.current.textContent)
        window.requestAnimationFrame(step.bind(undefined, prev));
        console.log('TOTAL:', totalPoints)
    }, [totalPoints]);

    function step(prev: number, timestamp: any) {
        if (!points.current) return
        const curr = Math.ceil(prev + ((totalPoints - prev) * 0.2))
        points.current.style.width = `${Math.min(100, Math.max(10, (curr / Math.max(communityPoints, bestPoints) * 100)))}%`
        points.current.textContent = curr.toString();
        if (curr != prev) {
            window.requestAnimationFrame(step.bind(undefined, curr));
        } else {
            points.current.textContent = totalPoints.toString();
        }
    }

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
                ref={points}
                className={styles.current}
                style={{ width: '100%' }}
            >0</div>
        </div >
    )
}