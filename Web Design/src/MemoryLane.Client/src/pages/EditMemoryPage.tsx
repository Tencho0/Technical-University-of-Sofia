import Button from '@mui/material/Button'
import { Link, useNavigate, useParams } from 'react-router'
import { isNotFound } from '../api/client'
import BackLink from '../components/BackLink'
import MemoryForm from '../components/MemoryForm'
import { EmptyState, ErrorState, LoadingState } from '../components/StateViews'
import { useMemory, useUpdateMemory } from '../hooks/useMemories'

export default function EditMemoryPage() {
  const id = Number(useParams().id)
  const navigate = useNavigate()
  const { data: memory, isPending, isError, error, refetch } = useMemory(id)
  const updateMemory = useUpdateMemory(id)

  if (!Number.isInteger(id) || isNotFound(error)) {
    return (
      <EmptyState
        caption="Missing"
        title="This memory doesn't exist"
        message="It may have been deleted, so there is nothing to edit."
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

  return (
    <div>
      <BackLink />
      <h1 className="mt-8 mb-10 text-[clamp(2.6rem,5.5vw,4rem)] font-[380] text-navy">Edit memory</h1>
      <MemoryForm
        initialValues={memory}
        submitLabel="Save changes"
        isSaving={updateMemory.isPending}
        saveFailed={updateMemory.isError}
        onSubmit={(changes) =>
          updateMemory.mutate(changes, { onSuccess: () => navigate(`/memories/${id}`) })
        }
        onCancel={() => navigate(`/memories/${id}`)}
      />
    </div>
  )
}
