import { useNavigate } from 'react-router'
import BackLink from '../components/BackLink'
import MemoryForm from '../components/MemoryForm'
import { useCreateMemory } from '../hooks/useMemories'

export default function CreateMemoryPage() {
  const navigate = useNavigate()
  const createMemory = useCreateMemory()

  return (
    <div>
      <BackLink />
      <h1 className="mt-8 mb-10 text-[clamp(2.6rem,5.5vw,4rem)] font-[380] text-navy">Add a memory</h1>
      <MemoryForm
        submitLabel="Save memory"
        isSaving={createMemory.isPending}
        saveFailed={createMemory.isError}
        onSubmit={(memory) =>
          createMemory.mutate(memory, { onSuccess: (created) => navigate(`/memories/${created.id}`) })
        }
        onCancel={() => navigate(-1)}
      />
    </div>
  )
}
