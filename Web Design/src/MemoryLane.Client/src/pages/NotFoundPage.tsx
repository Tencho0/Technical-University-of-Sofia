import Button from '@mui/material/Button'
import { Link } from 'react-router'
import { BlankPhoto } from '../components/StateViews'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center py-12 text-center sm:py-20">
      <BlankPhoto caption="404" tilt={5} />
      <h1 className="mt-12 text-[clamp(2.6rem,6vw,4.25rem)] font-[380] text-navy">Page not found</h1>
      <p className="mt-4 max-w-md text-lg text-slate">
        There is nothing at this address. The link may be mistyped, or the page was moved.
      </p>
      <Button component={Link} to="/" variant="contained" size="large" sx={{ mt: 5 }}>
        Go to the home page
      </Button>
    </div>
  )
}
