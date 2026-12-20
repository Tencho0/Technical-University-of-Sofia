import Button from '@mui/material/Button'
import { Link, NavLink } from 'react-router'

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="size-7 shrink-0 max-[359px]:hidden sm:size-8" aria-hidden="true">
      <rect x="5" y="3" width="22" height="26" rx="3" fill="#fff" stroke="currentColor" strokeWidth="2" transform="rotate(-6 16 16)" />
      <rect x="8.5" y="6.5" width="15" height="14" rx="1.5" fill="var(--ink-accent)" transform="rotate(-6 16 16)" />
    </svg>
  )
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 [@media(max-height:500px)]:static border-b border-dashed border-line bg-white/75 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-2 py-1.5 text-navy no-underline">
          <Logo />
          <span className="truncate font-display text-base font-[520] min-[360px]:text-lg sm:text-[1.35rem] tracking-tight">MemoryLane</span>
        </Link>

        <div className="flex shrink-0 items-center gap-1 sm:gap-5">
          <NavLink
            to="/memories"
            end
            className={({ isActive }) =>
              `px-1.5 py-2 font-semibold whitespace-nowrap no-underline underline-offset-8 transition-colors ${
                isActive ? 'text-navy underline decoration-accent decoration-dashed decoration-2' : 'text-slate hover:text-navy'
              }`
            }
          >
            Memories
          </NavLink>
          <Button component={Link} to="/memories/create" variant="contained" size="small" sx={{ minHeight: 40, px: { xs: 1.75, sm: 2.75 }, whiteSpace: 'nowrap' }}>
            <span className="sm:hidden">+ Add</span>
            <span className="hidden sm:inline">Add memory</span>
          </Button>
        </div>
      </nav>
    </header>
  )
}
