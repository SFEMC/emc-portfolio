import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import ProductManagement from './pages/ProductManagement'
import EducationCloud from './pages/EducationCloud'
import Experience from './pages/Experience'
import Writing from './pages/Writing'
import Article from './pages/Article'
import ThingsIveBuilt from './pages/ThingsIveBuilt'
// Private sections. Reachable by direct link only; not linked from any nav.
import ArtOfSystemicDesign from './pages/ArtOfSystemicDesign'
import ArtOfSystemicDesignArticle from './pages/ArtOfSystemicDesignArticle'
import EyesWideOpen from './pages/EyesWideOpen'
import EyesWideOpenEssay from './pages/EyesWideOpenEssay'
import Collections from './pages/Collections'
import NotFound from './pages/NotFound'
import Maintenance from './pages/Maintenance'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <PageTransition>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/product-management" element={<ProductManagement />} />
        <Route path="/education-cloud" element={<EducationCloud />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/writing" element={<Writing />} />
        <Route path="/articles/:slug" element={<Article />} />
        <Route path="/about" element={<About />} />
        <Route path="/things-ive-built" element={<ThingsIveBuilt />} />
        {/* Old addresses. vercel.json sends permanent redirects for direct visits;
            these cover navigation inside the app. */}
        <Route path="/design-authority" element={<Navigate to="/product-management" replace />} />
        <Route path="/delivery" element={<Navigate to="/product-management" replace />} />
        <Route path="/delivery/education-cloud" element={<Navigate to="/education-cloud" replace />} />
        <Route path="/articles" element={<Navigate to="/writing" replace />} />
        <Route path="/projects" element={<Navigate to="/things-ive-built" replace />} />
        <Route path="/resources" element={<Navigate to="/writing" replace />} />
        {/* Private sections — direct link only, noindex/nofollow, no nav entry */}
        <Route path="/collections" element={<Collections />} />
        <Route path="/art-of-systemic-design" element={<ArtOfSystemicDesign />} />
        <Route path="/art-of-systemic-design/:slug" element={<ArtOfSystemicDesignArticle />} />
        <Route path="/eyes-wide-open" element={<EyesWideOpen />} />
        <Route path="/eyes-wide-open/:slug" element={<EyesWideOpenEssay />} />
        {/* Catch-all: any unknown address shows the not-found page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTransition>
  )
}

// Site-wide holding page. While HOLDING_PAGE_ON_LIVE is true, every public
// address on the live domain shows the holding page with no navigation.
// Vercel preview links and local development show the full site, so the
// rebuild can be reviewed before launch. The private sections keep working.
// Set HOLDING_PAGE_ON_LIVE to false to bring the full site back on the live domain.
const HOLDING_PAGE_ON_LIVE = false
const LIVE_HOSTS = ['eddystonemersey.com', 'www.eddystonemersey.com']
const MAINTENANCE =
  HOLDING_PAGE_ON_LIVE && typeof window !== 'undefined' && LIVE_HOSTS.includes(window.location.hostname)
const PRIVATE_PREFIXES = ['/collections', '/art-of-systemic-design', '/eyes-wide-open']

function Shell() {
  const { pathname } = useLocation()
  const isPrivate = PRIVATE_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'))
  if (MAINTENANCE && !isPrivate) return <Maintenance />
  return (
    <div className="bg-bg min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Shell />
    </BrowserRouter>
  )
}
