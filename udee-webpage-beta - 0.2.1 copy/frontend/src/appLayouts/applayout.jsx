import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

function applayout() {
  return (
    <div className="min-h-screen bg-white font-sans ">
      <Navbar />
      
      <main>
        <Outlet />
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-zinc-100 py-12">
        <div className="max-w-[1700px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white font-bold italic text-sm">U</span>
            </div>
            <span className="font-bold tracking-tight">DEE</span>
          </div>
          <p className="text-zinc-400 text-sm font-medium"> 2026 UDEE Real Estate Platform. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-black">Privacy</a>
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-black">Terms</a>
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-black">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default applayout