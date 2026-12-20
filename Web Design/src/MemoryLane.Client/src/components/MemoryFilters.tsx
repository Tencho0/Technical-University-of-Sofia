import Chip from '@mui/material/Chip'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import { CATEGORIES, CATEGORY_LABELS, type Category } from '../types/memory'

export type CategoryFilter = Category | 'All'
export type SortOrder = 'newest' | 'oldest'

interface MemoryFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  category: CategoryFilter
  onCategoryChange: (value: CategoryFilter) => void
  sort: SortOrder
  onSortChange: (value: SortOrder) => void
}

const SearchIcon = (
  <svg viewBox="0 0 24 24" className="size-5 text-mist" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" strokeLinecap="round" />
  </svg>
)

export default function MemoryFilters(props: MemoryFiltersProps) {
  const { search, onSearchChange, category, onCategoryChange, sort, onSortChange } = props

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <TextField
          label="Search by title"
          type="search"
          size="small"
          fullWidth
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          slotProps={{
            input: { startAdornment: <InputAdornment position="start">{SearchIcon}</InputAdornment> },
          }}
        />
        <TextField
          select
          label="Sort by date"
          size="small"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOrder)}
          className="sm:w-56 sm:shrink-0"
        >
          <MenuItem value="newest">Newest first</MenuItem>
          <MenuItem value="oldest">Oldest first</MenuItem>
        </TextField>
      </div>

      <div
        role="group"
        aria-label="Filter by category"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {(['All', ...CATEGORIES] as const).map((value) => {
          const selected = value === category
          return (
            <Chip
              key={value}
              label={value === 'All' ? 'All categories' : CATEGORY_LABELS[value]}
              color={selected ? 'primary' : 'default'}
              variant={selected ? 'filled' : 'outlined'}
              aria-pressed={selected}
              onClick={() => onCategoryChange(value)}
              sx={{ flexShrink: 0, height: { xs: 38, sm: 34 }, ...(!selected && { bgcolor: '#fff', borderColor: 'var(--ink-line)' }) }}
            />
          )
        })}
      </div>
    </div>
  )
}
