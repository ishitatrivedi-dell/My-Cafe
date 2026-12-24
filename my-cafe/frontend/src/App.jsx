import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import DesiMenu from './pages/DesiMenu.jsx'
import MulticuisineMenu from './pages/MulticuisineMenu.jsx'
import SubCuisineMenu from './pages/SubCuisineMenu.jsx'
import MenuItemDetail from './pages/MenuItemDetail.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import './App.css'

function SiteLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/desi" element={<DesiMenu />} />
          <Route path="/menu/multicuisine" element={<MulticuisineMenu />} />
          <Route path="/menu/items/:itemId" element={<MenuItemDetail />} />
          <Route path="/menu/:cuisineSlug/:subCuisineSlug" element={<SubCuisineMenu />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <SiteLayout />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
