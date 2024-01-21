import styles from '@/styles/Animations.module.scss'
import { useEffect, useState } from 'react';
import { Howl } from 'howler';
import { AnimationStructure } from '@/classes/fruits';
import Image from 'next/image';
import Circle from '@/assets/circle.svg'

interface Props {
    lastAnimation: AnimationStructure[]
    isMuted: boolean | undefined
}

export default function AnimationsBoard({ lastAnimation, isMuted }: Props) {

    const [fruitsAnimation, setFruitsAnimation] = useState<AnimationStructure[]>([])

    var pop: Howl, whoosh: Howl;

    useEffect(() => {
        setFruitsAnimation(lastAnimation)
    }, [lastAnimation])

    useEffect(() => {
        if (!pop && !whoosh) {
            pop = new Howl({
                src: ['/pop.wav']
            });
            whoosh = new Howl({
                src: ['/whoosh.wav']
            });
        }
        let timer = setTimeout(() => {
            if (fruitsAnimation.length > 0) {
                const removed = fruitsAnimation.pop()
                const updatedData = fruitsAnimation.slice(0, -1); // Remove the last entry
                setFruitsAnimation(updatedData);
                if (isMuted) return
                switch (removed?.name) {
                    case 'blink':
                        pop.rate(0.2 + Math.random() * 0.2)
                        pop.play()
                        break;
                    case 'grow':
                        whoosh.rate(0.8 + Math.random() * 0.2)
                        whoosh.play()
                        break
                }
            }
        }, 60)
        return () => {
            clearTimeout(timer); // Clear the timeout if the component unmounts or the effect is re-triggered
        };
    }, [fruitsAnimation]);

    const renderAnimations = () => {
        const animations = new Array<AnimationStructure>(36)
            .fill({ name: 'empty', position: 0, value: '' })
        fruitsAnimation.forEach((a) => {
            animations[a.position] = a
        });
        return animations.map((a, idx) => {
            return <div key={idx} className={styles[a.name]}>
                <svg width="100%" height="100%">
                    <circle className={styles[a.name]} cy="1.75rem" cx="1.75rem" r="26" stroke="transparent" fill="none" />
                </svg>
            </div>
        })
    }

    return (
        <div className={styles.animationHolder}>
            {renderAnimations()}
        </div>
    )
}