
import styles from '@/styles/Home.module.scss'
import fruitStyles from '@/styles/Fruits.module.scss'

import { AnimationStructure, FruitGrid, GetFruitByIndex, GetFruitName } from '@/classes/fruits'
import { useEffect, useRef, useState, KeyboardEvent } from 'react';
import { useSwipeable } from 'react-swipeable';

import Points from '@/components/points'
import Lifes from '@/components/lifes';
import AnimationsBoard from '@/components/animationsBoard';
import EffectsBoard from '@/components/effectBoard';
import HarvestFinishedModal from '@/components/harvestFinishedModal'
import AdsComponent from '@/components/adsComponent';
import Image from 'next/image';
import Link from 'next/link';

interface Props {
  seed: string
  community: { points: number }
  dict: any
}

interface TodayBest {
  grid: number[],
  points: number,
  seed: string,
  moves: number[]
}

export default function Home({ seed, community, dict }: Props) {

  const saveScore = (grid: number[], points: number, moves: number[]): TodayBest => {
    const data: TodayBest = {
      seed,
      grid,
      points,
      moves
    }
    localStorage.setItem('today-best', JSON.stringify(data))
    return data
  }

  const loadScore = (): TodayBest => {
    try {
      // @ts-ignore
      const todayBest = JSON.parse(localStorage.getItem('today-best')) as TodayBest
      if (todayBest.seed != fruits.seed) throw 'Not same seed as stored, cleaning today best'
      return todayBest
    } catch {
      return {
        grid: new Array(36).fill(0),
        points: 0,
        seed: seed,
        moves: []
      }
    }
  }

  const [fruits] = useState<FruitGrid>(new FruitGrid(seed))
  const [fruitsGrid, setFruitsGrid] = useState<number[][]>()
  const [fruitsAnimation, setFruitsAnimation] = useState<AnimationStructure[]>([])

  const [todayBest, setTodaybest] = useState<TodayBest>(loadScore());
  const [totalPoints, setTotalPoints] = useState<number>(0);
  const [totalLives, setTotalLives] = useState<number>(6);

  const [showHarvestFinished, setShowHarvestFinished] = useState<boolean>(false);

  const board = useRef<HTMLInputElement>(null);
  const points = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFruitsGrid(fruits.toArray())
    if (board.current) board.current.focus();
    fetch(new URL(`${window.location.origin}/api/login`)).then((res) => {
      return res.text()
    }).then(console.log)
    // fruits.reset([
    //   0, 5, 0, 5, 0, 5,
    //   1, 1, 1, 1, 1, 1,
    //   0, 0, 5, 1, 5, 1,
    //   0, 1, 5, 0, 5, 0,
    //   0, 0, 0, 0, 0, 0,
    //   0, 0, 0, 0, 0, 0,
    // ])
  }, []);

  const executeTurn = (direction: number) => {
    if (totalLives <= 0) return
    const updatedGrid = fruits.endTurn(direction)
    setFruitsGrid(updatedGrid.grid)
    setFruitsAnimation(updatedGrid.animations)
    setTotalPoints(fruits.points)
    setTotalLives(fruits.lives)
    if (fruits.lives == 0) {
      const finishedHarvest = fruits.endHarvest()
      setFruitsAnimation(finishedHarvest.animations)
      setTotalPoints(finishedHarvest.points)
      setTimeout(() => setShowHarvestFinished(true), 50 * finishedHarvest.animations.length)
      if (finishedHarvest.points > todayBest.points) {
        setTodaybest(saveScore(
          finishedHarvest.grid,
          finishedHarvest.points,
          finishedHarvest.moves
        ))
      }
    }
  }

  const restart = () => {
    const updatedGrid = fruits.restart()
    setFruitsGrid(updatedGrid.grid)
    setFruitsAnimation([])
    setTotalPoints(fruits.points)
    setTotalLives(fruits.lives)
    setShowHarvestFinished(false)
    setTotalPoints(0)
    if (board.current) board.current.focus();
  }

  const submitTodayBest = () => {
    fetch(new URL(`${window.location.origin}/api/save-score`), {
      method: 'POST',
      body: JSON.stringify(todayBest)
    }).then((res) => {
      return res.text()
    }).then((res) => {
      // const gridChars = todayBest.grid.map(e => {
      //   if (e < 16) return GetFruitByIndex(e)
      //   return "◾️"
      // }).map((e, idx) => {
      //   if ((idx + 1) % 6 == 0) return e + '\n'
      //   return e
      // })
      // let message = dict.gameover.postmessage.replace('{points}', todayBest.points)
      // message += gridChars.join('')
      // window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`, '_blank', 'noreferrer');
    })
  }

  const handlers = useSwipeable({
    onSwipedUp: () => {
      executeTurn(0)
    },
    onSwipedDown: () => {
      executeTurn(1)
    },
    onSwipedLeft: () => {
      executeTurn(2)
    },
    onSwipedRight: () => {
      executeTurn(3)
    },
    preventScrollOnSwipe: true
  });

  const handleKeyReleased = (event: KeyboardEvent) => {
    if (!fruits) return
    if (event.key === 'ArrowUp') {
      executeTurn(0)
    }
    if (event.key === 'ArrowDown') {
      executeTurn(1)
    }
    if (event.key === 'ArrowLeft') {
      executeTurn(2)
    }
    if (event.key === 'ArrowRight') {
      executeTurn(3)
    }
  };

  const handleKeyPressed = (event: KeyboardEvent) => {
    if (!fruits) return
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowDown':
      case 'ArrowLeft':
      case 'ArrowRight':
        event.preventDefault();
    }
  };

  return (
    <main className={styles.main}
      ref={board}
      tabIndex={-1}
      onKeyDown={handleKeyPressed}
      onKeyUp={handleKeyReleased}
    >
      <div>{community.points}</div>
      <div className={styles.holder} {...handlers}>
        <div className={styles.board}>
          {fruitsGrid && fruitsGrid.map((f) => {
            return <div key={f[0]} className={fruitStyles[GetFruitName(f[1])]}>
              {GetFruitByIndex(f[1])}
            </div>
          })}
        </div>
        <AnimationsBoard lastAnimation={fruitsAnimation} />
        <EffectsBoard lastAnimation={fruitsAnimation} dict={dict}></EffectsBoard>
        {showHarvestFinished ? <HarvestFinishedModal
          points={todayBest.points}
          reset={restart}
          submit={submitTodayBest}
          dict={dict}
        ></HarvestFinishedModal> : null}
      </div>
      <div className={styles.hud}>
        <div ref={points}><Points totalPoints={totalPoints} dict={dict} /></div>
        <Lifes totalLifes={totalLives} />
      </div>
      <hr />
      <div className={styles.instructions}>

        <h2>{dict.howtoplay.title}</h2>
        <p>{dict.howtoplay.part1}</p>
        <p>{dict.howtoplay.part2}</p>
        <p>
          {dict.howtoplay.part3}<br />
          {dict.howtoplay.part4}<br />
          {dict.howtoplay.part5}<br />
          {dict.howtoplay.part6}<br />
          {dict.howtoplay.part7}<br />
          {dict.howtoplay.part8}<br />
          {dict.howtoplay.part9}
        </p>
        <p>{dict.howtoplay.part10}</p>
        <p>{dict.howtoplay.part11}</p>
      </div>
      <hr />
      <div className={styles.credits}>
        <p>{dict.credits}</p>
        <Link className={styles.avatar} href="https://twitter.com/filipesoccol" target='_blank'>
          <Image src="/creator.png" alt="Creator avatar" width={80} height={80} />
        </Link>
      </div>
    </main >
  )
}

interface ServerProp {
  locale: string
}

export async function getServerSideProps({ locale }: ServerProp) {

  const fruits = new FruitGrid()

  const req = await fetch(`https://fruit.dance/api/load-top-score/`)
  const data: any = await req.json()

  const dict = await import(`../dictionaries/${locale}`);

  return { props: { seed: fruits.seed, community: data, dict: JSON.parse(JSON.stringify(dict)) } }
}