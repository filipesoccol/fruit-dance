import { useEffect, useState } from 'react';
import styles from '@/styles/Components.module.scss'

interface Props {
    anim: any
    left: number,
    top: number
}

export default function Particle({ anim, left, top }: Props) {

    const [start, setStart] = useState<boolean>(true);

    useEffect(() => {
        setStart(true)
        setTimeout(() => {
            setStart(false);
        }, 20)
    }, [anim]);

    return (
        <div className={styles[anim]} style={{
            transform: `translate(${!start ? '0' : left}px,${!start ? '0' : top}px)`,
            transition: `${start ? 'none' : 'all 0.2s ease-out'}`,
        }}>{anim.value ? anim.value : ''}</div>
    )
}