import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import CreateMemoryPage from './pages/CreateMemoryPage'
import EditMemoryPage from './pages/EditMemoryPage'
import HomePage from './pages/HomePage'
import MemoriesPage from './pages/MemoriesPage'
import MemoryDetailsPage from './pages/MemoryDetailsPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/memories" element={<MemoriesPage />} />
        <Route path="/memories/create" element={<CreateMemoryPage />} />
        <Route path="/memories/:id" element={<MemoryDetailsPage />} />
        <Route path="/memories/:id/edit" element={<EditMemoryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
