import styles from '@/styles/Components.module.scss'
import { RefObject, useEffect, useState } from 'react';
import { AnimationStructure } from '@/classes/fruits';
import Particle from './particles';

interface Props {
    lastAnimation: AnimationStructure[],
    targetElement: RefObject<HTMLDivElement>
}

export default function AnimationsParticle({ lastAnimation, targetElement }: Props) {

    const [fruitsAnimation, setFruitsAnimation] = useState<AnimationStructure[]>([])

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
                        break;
                    case 'grow':
                        break
                }
            }
        }, 100)
        return () => {
            clearTimeout(timer); // Clear the timeout if the component unmounts or the effect is re-triggered
        };
    }, [fruitsAnimation]);

    const renderAnimations = () => {

        let objectLeft = 0;
        let objectTop = 0;

        const objectRect = targetElement.current?.getBoundingClientRect()

        if (objectRect) {
            objectLeft = objectRect.left;
            objectTop = objectRect.top;
        }

        const animations = new Array(36)
            .fill({ name: 'empty' })
        fruitsAnimation.forEach((a, idx) => {
            animations[a.position] = a
        });
        return animations.map((a, idx) => {
            const left = (idx % 6) * 60
            const top = 360 - Math.floor(idx / 6) * 60
            return <Particle key={idx} anim={a} left={left} top={-top} />
        })
    }

    return (
        <div className={styles.particleHolder}>
            {renderAnimations()}
        </div>
    )
}