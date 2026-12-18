import Card from '@mui/material/Card'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { CATEGORY_LABELS, formatDate, type MemoryInput } from '../types/memory'

interface MemoryCardProps {
  /** A saved memory (with id) links to its page; a draft (without id) is shown as a preview */
  memory: Partial<MemoryInput> & { id?: number }
  /** Rotation in degrees; by default every card gets its own slight tilt */
  tilt?: number
  className?: string
  style?: CSSProperties
}

const TILTS = [-1.8, 1.2, -0.7, 2, -1.3, 0.8]

function tiltFor(id = 0) {
  return TILTS[id % TILTS.length]
}

export default function MemoryCard({ memory, tilt, className = '', style }: MemoryCardProps) {
  const rotation = tilt ?? tiltFor(memory.id)
  const linkProps = memory.id !== undefined ? { component: Link, to: `/memories/${memory.id}` } : {}

  return (
    <Card
      {...linkProps}
      elevation={0}
      className={`polaroid @container ${className}`}
      style={{ '--tilt': `${rotation}deg`, ...style } as CSSProperties}
    >
      <div className="polaroid-photo">
        {memory.imageUrl && (
          <img
            src={memory.imageUrl}
            alt=""
            loading="lazy"
            onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
            onLoad={(e) => (e.currentTarget.style.visibility = 'visible')}
          />
        )}
      </div>

      {/* Caption sizes follow the card width, so small cards on phones stay readable */}
      <div className="polaroid-caption px-0.5 pt-3 pb-4 @[14rem]:px-1 @[14rem]:pt-4 @[14rem]:pb-5">
        <h3 className="line-clamp-2 text-[1.05rem] leading-tight font-[450] @[14rem]:text-[1.3rem] text-navy">
          {memory.title?.trim() || <span className="text-mist">Untitled memory</span>}
        </h3>
        <div className="mt-2 flex flex-col gap-0.5 @[14rem]:flex-row @[14rem]:flex-wrap @[14rem]:items-baseline @[14rem]:justify-between @[14rem]:gap-x-3 text-[0.8rem] text-slate @[14rem]:mt-2.5 @[14rem]:text-[0.9rem]">
          <span className="whitespace-nowrap">{memory.memoryDate ? formatDate(memory.memoryDate) : 'No date yet'}</span>
          {memory.category && (
            <span className="font-semibold whitespace-nowrap text-accent-deep">{CATEGORY_LABELS[memory.category]}</span>
          )}
        </div>
      </div>
    </Card>
  )
}
