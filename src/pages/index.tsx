import Head from 'next/head'
import styles from '@/styles/Home.module.scss'
import fruitStyles from '@/styles/Fruits.module.scss'

import { AnimationStructure, FruitGrid, GetFruitByIndex, GetFruitName, Fruits } from '@/classes/fruits'
import { useEffect, useMemo, useRef, useState, KeyboardEvent } from 'react';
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
  imagePath: string,
  seed: string
}

interface TodayBest {
  grid: number[],
  points: number,
  seed: string
}

export default function Home({ imagePath, seed }: Props) {

  const saveScore = (grid: number[], points: number): TodayBest => {
    const data: TodayBest = {
      seed,
      grid,
      points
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
        seed: seed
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
        setTodaybest(saveScore(finishedHarvest.grid, finishedHarvest.points))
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
      const gridChars = todayBest.grid.map(e => {
        if (e < 16) return GetFruitByIndex(e)
        return "◾️"
      }).map((e, idx) => {
        if ((idx + 1) % 6 == 0) return e + '\n'
        return e
      })
      let message = `I scored ${todayBest.points} points in today's harvest at fruit.dance!\n`
      message += gridChars.join('')
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`, '_blank', 'noreferrer');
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
      <Head>
        <link rel="icon" href={imagePath} />
      </Head>
      <div className={styles.holder} {...handlers}>
        <div className={styles.board}>
          {fruitsGrid && fruitsGrid.map((f) => {
            return <div key={f[0]} className={fruitStyles[GetFruitName(f[1])]}>
              {GetFruitByIndex(f[1])}
            </div>
          })}
        </div>
        <AnimationsBoard lastAnimation={fruitsAnimation} />
        <EffectsBoard lastAnimation={fruitsAnimation}></EffectsBoard>
        {showHarvestFinished ? <HarvestFinishedModal
          points={todayBest.points}
          reset={restart}
          submit={submitTodayBest}
        ></HarvestFinishedModal> : null}
      </div>
      <div className={styles.hud}>
        <div ref={points}><Points totalPoints={totalPoints} /></div>
        <Lifes totalLifes={totalLives} />
      </div>
      <hr />
      <div className={styles.instructions}>

        <h2>How to play:</h2>
        <p>Whether you&apos;re swiping on your mobile or arrow-smashing on your keyboard, it&apos;s time to mix and match those juicy fruits. Press them together and watch the magic happen as they transform into entirely new fruits! Remember, fruits of the same color or type can be combined.</p>
        <p>But hold on tight because we&apos;re saving the best for last. The ultimate fusion awaits when you successfully merge two mangoes. Prepare for a tropical twist as one of those mangoes turns into a coconut! Talk about a fruity surprise! And that&apos;s not all – once those mangoes unite, the grid gets a refreshing makeover. Green and red fruits will fill up the empty spaces, ready for you to keep on merging!</p>
        <p>
          Here follows the fruits evolution:<br />
          🍐🍈🍏🥝🥑 - 1 Points<br />
          🍒🍓🍎🍉 - 2 Points<br />
          🍍🍌🍋 - 4 Points<br />
          🍑🍊 - 8 Points<br />
          🥭 - 16 Points<br />
          🥥 - 100 Points
        </p>
        <p>But remember, every time you make a move that doesn&apos;t result in a merge, you&apos;ll lose a precious ❤︎. Keep an eye on those hearts because once they&apos;re all gone, the game comes to an end. But fear not, your remaining fruits on the grid won&apos;t go to waste! They&apos;ll be converted into valuable points.</p>
        <p>Feeling competitive? Show off your fruit-merging skills on social networks and challenge other players to beat your high score.</p>
      </div>
      <hr />
      <div className={styles.credits}>
        <p>Created by</p>
        <Link className={styles.avatar} href="https://twitter.com/filipesoccol" target='_blank'>
          <Image src="/creator.png" alt="Creator avatar" width={80} height={80} />
        </Link>
      </div>
    </main >
  )
}

// This gets called on every request
export async function getServerSideProps() {
  // Fetch data from external API

  const size = 200
  const gridCols = 6
  const squareSize = size / gridCols;
  let svgString = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 200 200">`;

  const fruits = new FruitGrid()

  for (let i = 0; i < gridCols; i++) {
    for (let j = 0; j < gridCols; j++) {
      const rect = `<rect
        x="${j * squareSize}" 
        y="${i * squareSize}"
        width="${squareSize}"
        height="${squareSize}"
        fill="${fruits.grid[i * gridCols + j].getRGBColor()}"
        /> `;
      svgString += rect;
    }
  }
  svgString += "</svg>"
  const base64String = Buffer.from(svgString).toString('base64');
  // Pass data to the page via props
  return { props: { imagePath: `data:image/svg+xml;base64,${base64String}`, seed: fruits.seed } }
}