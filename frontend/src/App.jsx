import { Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import CategoryProducts from './pages/CategoryProducts'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<Products />} />
  <Route
  path="/products/:category"
  element={<Products />}
/>
  <Route path="*" element={<Navigate to="/" replace />} />
</Routes>

      <Footer />
    </>
  )
}

export default App
