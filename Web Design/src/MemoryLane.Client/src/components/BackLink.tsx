import { Link } from 'react-router'

export default function BackLink() {
  return (
    <Link
      to="/memories"
      className="-my-2 inline-flex items-center gap-1.5 py-2 font-semibold text-slate no-underline hover:text-navy"
    >
      <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12.5 4.5 7 10l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      All memories
    </Link>
  )
}
