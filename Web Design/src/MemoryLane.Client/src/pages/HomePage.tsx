import Button from '@mui/material/Button'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import MemoryCard from '../components/MemoryCard'
import { BlankPhoto, ErrorState, LoadingState } from '../components/StateViews'
import { useMemories } from '../hooks/useMemories'
import { sortByDate } from '../types/memory'

// Where each photo of the stack lies on the "desk", from the back to the front
const STACK = [
  { left: '0%', top: '8%', tilt: -9, delay: 0 },
  { left: '38%', top: '0%', tilt: 7, delay: 160 },
  { left: '19%', top: '17%', tilt: -2.5, delay: 320 },
]

export default function HomePage() {
  const { data: memories, isPending, isError, refetch } = useMemories()

  // The three most recent memories, with the newest one on top of the stack
  const latest = sortByDate(memories ?? [], 'newest').slice(0, 3).reverse()

  return (
    <section className="grid items-center gap-14 sm:gap-16 md:grid-cols-[1.05fr_1fr] md:gap-8 lg:min-h-[calc(100vh-14rem)]">
      <div>
        <h1 className="text-[clamp(2.9rem,7.4vw,6.4rem)] leading-[0.94] font-[360] text-navy">
          Keep the moments worth returning to.
        </h1>
        <p className="mt-8 max-w-[32rem] text-lg text-slate">
          MemoryLane is a personal diary for your photos and the stories behind them. Give each
          moment a date and a place, and find it again whenever you want.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button component={Link} to="/memories/create" variant="contained" size="large">
            Add a memory
          </Button>
          <Button component={Link} to="/memories" size="large">
            Browse all memories
          </Button>
        </div>
      </div>

      <div>
        <h2 className="sr-only">Latest memories</h2>
        {isPending && <LoadingState />}
        {isError && <ErrorState onRetry={() => refetch()} />}

        {memories?.length === 0 && (
          <div className="flex justify-center py-10">
            <BlankPhoto caption="Your first memory" tilt={-5} />
          </div>
        )}

        {latest.length > 0 && (
          <div className="photo-stack relative mx-auto aspect-[1/1.02] w-[88%] max-w-[540px] sm:w-full">
            {latest.map((memory, index) => {
              const place = STACK[index + (STACK.length - latest.length)]
              return (
                <MemoryCard
                  key={memory.id}
                  memory={memory}
                  tilt={place.tilt}
                  className="settle absolute w-[60%] sm:w-[58%] hover:z-10 focus-visible:z-10"
                  style={{ left: place.left, top: place.top, '--delay': `${place.delay}ms` } as CSSProperties}
                />
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
