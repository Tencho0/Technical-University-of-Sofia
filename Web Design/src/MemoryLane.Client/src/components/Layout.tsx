import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Navbar from './Navbar'

export default function Layout() {
  const { pathname } = useLocation()

  // Start every page at the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    // overflow-x-clip keeps tilted photos from widening the page on phones
    <div className="overflow-x-clip">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pt-10 pb-24 sm:px-8 sm:pt-14">
        <Outlet />
      </main>
    </div>
  )
}
