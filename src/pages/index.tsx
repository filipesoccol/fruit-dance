
import styles from '@/styles/Home.module.scss'
import fruitStyles from '@/styles/Fruits.module.scss'

import { AnimationStructure, FruitGrid, GetFruitByIndex, GetFruitName } from '@/classes/fruits'
import { useEffect, useRef, useState, KeyboardEvent } from 'react';
import { useSwipeable } from 'react-swipeable';
import { v4 as uuidv4 } from 'uuid';

import Points from '@/components/points'
import Lifes from '@/components/lifes';
import AnimationsBoard from '@/components/animationsBoard';
import EffectsBoard from '@/components/effectBoard';
import HarvestFinishedModal from '@/components/harvestFinishedModal'
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import Head from 'next/head';

// Google Cloud Services
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, onSnapshot, DocumentSnapshot } from "firebase/firestore"

// Google Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyBiGyEG48TuDcSNS5Dxq7P0_LE_BYyrlGY",
  authDomain: "test-project-eff92.firebaseapp.com",
  databaseURL: "https://test-project-eff92.firebaseio.com",
  projectId: "test-project-eff92",
  storageBucket: "test-project-eff92.appspot.com",
  messagingSenderId: "1047628407074",
  appId: "1:1047628407074:web:00de96979986d78e3c457b"
};

interface Props {
  seed: string
  isMobile: boolean
  dict: any
  locale: string
}

interface TodayBest {
  grid: number[],
  points: number,
  seed: string,
  moves: number[]
}

export default function Home({ seed, isMobile, dict, locale }: Props) {

  const [fruits] = useState<FruitGrid>(new FruitGrid(seed))
  const [fruitsGrid, setFruitsGrid] = useState<number[][]>()
  const [fruitsAnimation, setFruitsAnimation] = useState<AnimationStructure[]>([])

  const [isMuted, setMute] = useState<boolean | undefined>()
  const [uuid, setUUID] = useState<string>('')
  const [todayBest, setTodaybest] = useState<TodayBest>({
    grid: [],
    points: 0,
    seed: '',
    moves: []
  });

  const [communityPoints, setCommunityPoints] = useState<number>(0)
  const [totalPoints, setTotalPoints] = useState<number>(0);
  const [totalLives, setTotalLives] = useState<number>(6);

  const [showHarvestFinished, setShowHarvestFinished] = useState<boolean>(false);

  const board = useRef<HTMLInputElement>(null);

  const saveScore = (grid: number[], points: number, moves: number[]): TodayBest => {
    const data: TodayBest = {
      seed,
      grid,
      points,
      moves
    }
    localStorage.setItem('today-best', JSON.stringify(data))
    // Initialize Firebase
    const app = initializeApp(firebaseConfig)
    const db = getFirestore(app)
    const userRef = doc(db, 'users', uuid, 'points', seed);
    setDoc(userRef, { points, moves }, { merge: true })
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

  useEffect(() => {

    setMute(Boolean(localStorage.getItem('sound-muted')))
    setTodaybest(loadScore())
    setFruitsGrid(fruits.toArray())
    if (board.current) board.current.focus();
    let u = localStorage.getItem('uuid')
    if (!u) {
      u = uuidv4()
      setUUID(u)
      localStorage.setItem('uuid', u)
    } else {
      setUUID(u)
    }
    // Initialize Firebase
    const app = initializeApp(firebaseConfig)
    const db = getFirestore(app)
    const seedRef = doc(db, 'seeds', seed)
    // @ts-ignore
    onSnapshot(seedRef, (docSnapshot: DocumentSnapshot<{ points: number }>) => {
      console.log('ENTROU')
      if (docSnapshot.exists()) {
        console.log('PASSOU', docSnapshot.data())
        setCommunityPoints(docSnapshot.data().points)
      } else {
        setCommunityPoints(0)
      }
    });

    const userRef = doc(db, 'users', u);
    setDoc(userRef, { lastLogin: Date.now(), }, { merge: true })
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
    const gridChars = todayBest.grid.map(e => {
      if (e < 16) return GetFruitByIndex(e)
      return "◾️"
    }).map((e, idx) => {
      if ((idx + 1) % 6 == 0) return e + '\n'
      return e
    })
    let message = dict.gameover.postmessage.replace('{points}', todayBest.points)
    message += gridChars.join('')
    try {
      if (isMobile) {
        // iOS & Android Deeplink
        window.open(`twitter://post?message=${encodeURIComponent(message)}`)
      } else {
        // Windows/Linux/MacOS
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`, '_blank', 'noreferrer');
      }
    } catch { }

    // fetch(new URL(`${window.location.origin}/api/save-score`), {
    //   method: 'POST',
    //   body: JSON.stringify(todayBest)
    // }).then((res) => {
    //   return res.text()
    // }).then((res) => {
    //   console.log(res)
    // })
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

  const toggleMute = (event: any) => {
    localStorage.setItem('sound-muted', (!isMuted).toString())
    setMute(!isMuted)
  }

  return (
    <main className={styles.main}
      ref={board}
      tabIndex={-1}
      onKeyDown={handleKeyPressed}
      onKeyUp={handleKeyReleased}
    >
      <Head>
        <title>{dict.SEO.title}</title>
        <meta key='ogtitle' property="og:title" content={dict.SEO.title} />
        <meta key="description" name="description" content={dict.SEO.description} />
        <meta
          property="og:description"
          name="description"
          content={dict.SEO.description}
          key="ogdescription"
        />
        <meta key='ttitle' name="twitter:title" content={dict.SEO.title} />
        <meta key='tdescription' name="twitter:description" content={dict.SEO.description} />
      </Head>
      {/* {isMobile ? null : <Script async src="/push-ad.js" />}
      <Script async src="/vignette-ad.js" /> */}
      <Points
        bestPoints={todayBest.points}
        totalPoints={totalPoints}
        communityPoints={communityPoints}
        dict={dict}
      />
      <div className={styles.holder} {...handlers}>
        <div className={styles.board}>
          {fruitsGrid && fruitsGrid.map((f) => {
            return <div key={f[0]} className={fruitStyles[GetFruitName(f[1])]}>
              {GetFruitByIndex(f[1])}
            </div>
          })}
        </div>
        <AnimationsBoard lastAnimation={fruitsAnimation} isMuted={isMuted} />
        <EffectsBoard lastAnimation={fruitsAnimation} dict={dict}></EffectsBoard>
        {showHarvestFinished ? <HarvestFinishedModal
          points={todayBest.points}
          reset={restart}
          submit={submitTodayBest}
          dict={dict}
        ></HarvestFinishedModal> : null}
      </div>
      <div className={styles.hud}>
        <Lifes totalLifes={totalLives} />
        <button onClick={toggleMute}>{isMuted ? '🔇' : '🔈'}</button>
      </div>
      <div className={styles.instructions}>

        <h2>{dict.howtoplay.title}</h2>
        <h3>{dict.howtoplay.part1}</h3>
        <p>{dict.howtoplay.part2}</p>
        <p>{dict.howtoplay.part3}</p>
        <div>
          <ul>
            <li>{dict.howtoplay.part4}</li>
            <li>{dict.howtoplay.part5}</li>
            <li>{dict.howtoplay.part6}</li>
            <li>{dict.howtoplay.part7}</li>
            <li>{dict.howtoplay.part8}</li>
            <li>{dict.howtoplay.part9}</li>
          </ul>
        </div>
        <p>{dict.howtoplay.part10}</p>
        <p>{dict.howtoplay.part11}</p>
      </div>
      <Link href={`/${locale}/privacy`} title={dict.privacyLink}>{dict.privacyLink}</Link>
      <hr />
      <div className={styles.credits}>
        <p>{dict.credits}</p>
        <Link className={styles.avatar} href="https://twitter.com/filipesoccol" target='_blank'>
          <Image src="/creator.png" alt="Filipe Soccol" title="Filipe Soccol Profile" width={80} height={80} />
        </Link>
      </div>
    </main >
  )
}

export async function getServerSideProps(context: any) {

  const fruits = new FruitGrid()
  const userAgent = context.req.headers['user-agent'];
  const isMobile = Boolean(userAgent.match(/iPhone|iPad|iPod|Android/i))
  const dict = await import(`../dictionaries/${context.locale}`);

  return {
    props: {
      seed: fruits.seed,
      isMobile,
      dict: dict.index,
      locale: context.locale
    }
  }
}