import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AuthProvider } from './contexts/AuthContext'
import { ContentProvider } from './contexts/ContentContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import EditFAB from './components/EditFAB'
import Home from './pages/Home'
import OurStory from './pages/OurStory'
import Collection from './pages/Collection'
import CustomFit from './pages/CustomFit'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"           element={<Home />} />
        <Route path="/our-story"  element={<OurStory />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/custom-fit" element={<CustomFit />} />
        <Route path="*"           element={<Home />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <ContentProvider>
        <div className="min-h-screen bg-surface font-body text-on-surface">
          <EditFAB />
          <Navbar />
          <AnimatedRoutes />
          <Footer />
        </div>
      </ContentProvider>
    </AuthProvider>
  )
}
