import { HashRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Results } from './pages/Results'
import { TestPage } from './pages/TestPage'
import { Tests } from './pages/Tests'

// HashRouter: GitHub Pages serves static files only, so deep links must not depend on server rewrites.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="results" element={<Results />} />
          <Route path="tests" element={<Tests />} />
          <Route path="tests/:slug" element={<TestPage />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
