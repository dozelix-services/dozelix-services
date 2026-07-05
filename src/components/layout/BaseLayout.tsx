import { Outlet } from 'react-router-dom'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function BaseLayout() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e8e8e8] font-mono">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
