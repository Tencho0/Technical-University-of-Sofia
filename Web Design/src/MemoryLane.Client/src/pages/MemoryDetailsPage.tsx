import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useState, type CSSProperties } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { isNotFound } from '../api/client'
import BackLink from '../components/BackLink'
import { EmptyState, ErrorState, LoadingState } from '../components/StateViews'
import { useDeleteMemory, useMemory } from '../hooks/useMemories'
import { CATEGORY_LABELS, formatDate } from '../types/memory'

export default function MemoryDetailsPage() {
  const id = Number(useParams().id)
  const navigate = useNavigate()
  const { data: memory, isPending, isError, error, refetch } = useMemory(id)
  const deleteMemory = useDeleteMemory()
  const [confirmOpen, setConfirmOpen] = useState(false)

  if (!Number.isInteger(id) || isNotFound(error)) {
    return (
      <EmptyState
        caption="Missing"
        title="This memory doesn't exist"
        message="It may have been deleted, or the link is wrong."
        action={
          <Button component={Link} to="/memories" variant="contained">
            Go to all memories
          </Button>
        }
      />
    )
  }
  if (isPending) return <LoadingState label="Loading memory…" />
  if (isError) return <ErrorState onRetry={() => refetch()} />

  function handleDelete() {
    deleteMemory.mutate(id, { onSuccess: () => navigate('/memories') })
  }

  return (
    <article>
      <BackLink />

      <div className="mt-10 grid items-start gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <figure className="polaroid mx-auto w-full max-w-md lg:max-w-[560px]" style={{ '--tilt': '-1.5deg' } as CSSProperties}>
          <div className="polaroid-photo">
            <img src={memory.imageUrl} alt={memory.title} />
          </div>
          <figcaption className="px-1 pt-5 pb-7 text-center font-display text-xl text-slate italic">
            {formatDate(memory.memoryDate)}
          </figcaption>
        </figure>

        <div className="lg:pt-6">
          <Chip label={CATEGORY_LABELS[memory.category]} color="primary" variant="outlined" size="small" />
          <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.9rem)] font-[400] text-navy">{memory.title}</h1>

          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 border-y border-dashed border-line py-5">
            <dt className="text-slate">Date</dt>
            <dd className="font-semibold">{formatDate(memory.memoryDate)}</dd>
            {memory.location && (
              <>
                <dt className="text-slate">Place</dt>
                <dd className="font-semibold">{memory.location}</dd>
              </>
            )}
          </dl>

          <p className="mt-8 max-w-prose text-lg leading-relaxed whitespace-pre-line">{memory.description}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button component={Link} to={`/memories/${memory.id}/edit`} variant="contained">
              Edit memory
            </Button>
            <Button variant="outlined" color="error" onClick={() => setConfirmOpen(true)}>
              Delete
            </Button>
          </div>
        </div>
      </div>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{ paper: { sx: { m: 2, width: 'calc(100% - 32px)' } } }}
      >
        <DialogTitle className="font-display! text-2xl! text-navy">Delete this memory?</DialogTitle>
        <DialogContent>
          <p className="text-slate">
            “{memory.title}” will be removed from your diary. This can't be undone.
          </p>
          {deleteMemory.isError && (
            <Alert severity="error" className="mt-4">
              The memory wasn't deleted. Check that the backend is running, then try again.
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)} sx={{ color: 'var(--ink-slate)' }}>
            Cancel
          </Button>
          <Button variant="contained" color="error" onClick={handleDelete} loading={deleteMemory.isPending} sx={{ whiteSpace: 'nowrap' }}>
            Delete memory
          </Button>
        </DialogActions>
      </Dialog>
    </article>
  )
}
