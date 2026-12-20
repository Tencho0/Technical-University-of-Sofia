import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import type { CSSProperties, ReactNode } from 'react'

/** An empty instant photo, used for empty, error and not-found screens */
export function BlankPhoto({ caption, tilt = -4 }: { caption: string; tilt?: number }) {
  return (
    <div className="polaroid w-36 sm:w-44" style={{ '--tilt': `${tilt}deg` } as CSSProperties}>
      <div className="polaroid-photo" />
      <p className="px-1 pt-3 pb-4 text-center font-display text-lg italic text-slate">{caption}</p>
    </div>
  )
}

export function LoadingState({ label = 'Loading memories…' }: { label?: string }) {
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-24 text-slate">
      <CircularProgress size={30} thickness={4} />
      <span>{label}</span>
    </div>
  )
}

interface MessageStateProps {
  title: string
  message: string
  caption: string
  action?: ReactNode
}

function MessageState({ title, message, caption, action }: MessageStateProps) {
  return (
    <div className="flex flex-col items-center px-4 py-8 text-center sm:py-20">
      <BlankPhoto caption={caption} />
      <h2 className="mt-10 text-3xl font-[420] text-navy sm:text-4xl">{title}</h2>
      <p className="mt-3 max-w-md text-slate">{message}</p>
      {action && <div className="mt-7">{action}</div>}
    </div>
  )
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div role="alert">
      <MessageState
        caption="No signal"
        title="Memories couldn't be loaded"
        message="The MemoryLane API didn't respond. Make sure the backend is running, then try again."
        action={
          onRetry && (
            <Button variant="contained" onClick={onRetry}>
              Try again
            </Button>
          )
        }
      />
    </div>
  )
}

export function EmptyState(props: MessageStateProps) {
  return <MessageState {...props} />
}
