import Button from '@mui/material/Button'
import { useState } from 'react'
import { Link } from 'react-router'
import MemoryCard from '../components/MemoryCard'
import MemoryFilters, { type CategoryFilter, type SortOrder } from '../components/MemoryFilters'
import { EmptyState, ErrorState, LoadingState } from '../components/StateViews'
import { useMemories } from '../hooks/useMemories'
import { sortByDate, type Memory } from '../types/memory'

/** Splits an already sorted list into [year, memories] groups, keeping the order */
function groupByYear(memories: Memory[]) {
  const groups: { year: string; memories: Memory[] }[] = []
  for (const memory of memories) {
    const year = memory.memoryDate.slice(0, 4)
    const last = groups[groups.length - 1]
    if (last?.year === year) last.memories.push(memory)
    else groups.push({ year, memories: [memory] })
  }
  return groups
}

export default function MemoriesPage() {
  const { data: memories, isPending, isError, refetch } = useMemories()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('All')
  const [sort, setSort] = useState<SortOrder>('newest')

  const query = search.trim().toLowerCase()
  const visible = sortByDate(
    (memories ?? []).filter(
      (memory) =>
        memory.title.toLowerCase().includes(query) &&
        (category === 'All' || memory.category === category),
    ),
    sort,
  )
  const isFiltered = query !== '' || category !== 'All'

  function clearFilters() {
    setSearch('')
    setCategory('All')
  }

  return (
    <div>
      <header className="flex flex-col gap-3 pb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[clamp(2.8rem,6vw,4.5rem)] font-[380] text-navy">Memories</h1>
          {memories && (
            <p className="mt-3 text-slate">
              {isFiltered
                ? `Showing ${visible.length} of ${memories.length} memories`
                : `${memories.length} ${memories.length === 1 ? 'memory' : 'memories'} in your diary`}
            </p>
          )}
        </div>
      </header>

      {isPending && <LoadingState />}
      {isError && <ErrorState onRetry={() => refetch()} />}

      {memories?.length === 0 && (
        <EmptyState
          caption="Nothing here yet"
          title="Your diary is empty"
          message="Add your first memory with a photo, a date and a few words about it."
          action={
            <Button component={Link} to="/memories/create" variant="contained">
              Add a memory
            </Button>
          }
        />
      )}

      {memories && memories.length > 0 && (
        <>
          <MemoryFilters
            search={search}
            onSearchChange={setSearch}
            category={category}
            onCategoryChange={setCategory}
            sort={sort}
            onSortChange={setSort}
          />

          {visible.length === 0 ? (
            <EmptyState
              caption="No match"
              title="No memories match your filters"
              message="Try a different title or category."
              action={
                <Button variant="outlined" onClick={clearFilters}>
                  Clear filters
                </Button>
              }
            />
          ) : (
            <div className="mt-10 flex flex-col gap-12 sm:mt-12 sm:gap-14">
              {groupByYear(visible).map((group) => (
                <section
                  key={group.year}
                  className="grid gap-6 border-t border-dashed border-line pt-6 sm:gap-8 sm:pt-8 lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-10"
                >
                  <h2 className="self-start text-5xl font-[300] sm:text-6xl text-navy lg:sticky lg:top-28 lg:text-7xl">
                    {group.year}
                  </h2>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-12 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                    {group.memories.map((memory) => (
                      <li key={memory.id}>
                        <MemoryCard memory={memory} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
