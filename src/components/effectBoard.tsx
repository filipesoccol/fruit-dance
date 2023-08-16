import { useEffect, useState } from 'react';
import { AnimationStructure } from '@/classes/fruits';

import styles from '@/styles/Animations.module.scss'

interface Props {
    lastAnimation: AnimationStructure[]
    dict: any
}

export default function EffectsBoard({ lastAnimation, dict }: Props) {

    const [animation, setAnimation] = useState<string>('empty')

    useEffect(() => {
        if (lastAnimation.filter((a) => a.name == 'grow').length > 5) {
            setAnimation('empty')
            setTimeout(() => setAnimation('regrow'), 10)
        }
    }, [lastAnimation])

    return (
        <div className={styles.effectHolder}>
            <svg className={styles[animation]} width="30px" height="30px">
                <path
                    d="M15 24.1294L5.98875 28.8669L7.70974 18.8327L0.41949 11.7265L10.4944 10.2625L15 1.13311L19.5056 10.2625L29.5805 11.7265L22.2903 18.8327L24.0113 28.8669L15 24.1294Z"
                    fill="white"
                    id="Fill"
                />
            </svg>
            <div className={styles.message + ' ' + styles[animation]}>{dict.effects.regrow}</div>
        </div>
    )
}