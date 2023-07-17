import styles from '@/styles/Components.module.scss'
import { useEffect, useState } from 'react';
import { Howl } from 'howler';
import { AnimationStructure } from '@/classes/fruits';

interface Props {
    lastAnimation: AnimationStructure[]
}

export default function AnimationsBoard({ lastAnimation }: Props) {

    const [fruitsAnimation, setFruitsAnimation] = useState<AnimationStructure[]>([])

    var pop = new Howl({
        src: ['/pop.wav']
    });
    var whoosh = new Howl({
        src: ['/whoosh.wav']
    });

    useEffect(() => {
        setFruitsAnimation(lastAnimation)
    }, [lastAnimation])

    useEffect(() => {
        let timer = setTimeout(() => {
            if (fruitsAnimation.length > 0) {
                const removed = fruitsAnimation.pop()
                const updatedData = fruitsAnimation.slice(0, -1); // Remove the last entry
                setFruitsAnimation(updatedData);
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
        }, 50)
        return () => {
            clearTimeout(timer); // Clear the timeout if the component unmounts or the effect is re-triggered
        };
    }, [fruitsAnimation]);

    const renderAnimations = () => {
        const animations = new Array(36)
            .fill({ name: 'empty' })
        fruitsAnimation.forEach((a) => {
            animations[a.position] = a.name
        });
        return animations.map((a, idx) => {
            return <div key={idx} className={styles[a]}></div>
        })
    }

    return (
        <div className={styles.animationHolder}>
            {renderAnimations()}
        </div>
    )
}