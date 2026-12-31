import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import DesiMenu from './pages/DesiMenu.jsx'
import MulticuisineMenu from './pages/MulticuisineMenu.jsx'
import MexicanLanding from './pages/MexicanLanding.jsx'
import MexicanCategoryMenu from './pages/MexicanCategoryMenu.jsx'
import ItalianLanding from './pages/ItalianLanding.jsx'
import ItalianCategoryMenu from './pages/ItalianCategoryMenu.jsx'
import CuisineMenu from './pages/CuisineMenu.jsx'
import Cart from './pages/Cart.jsx'
import { CartProvider } from './context/CartContext.jsx'
import SubCuisineMenu from './pages/SubCuisineMenu.jsx'
import MenuItemDetail from './pages/MenuItemDetail.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import './App.css'

const chineseItems = ['Veg Hakka Noodles','Schezwan Noodles','Chilli Garlic Noodles','Veg Fried Rice','Schezwan Fried Rice','Triple Schezwan Rice','Veg Manchurian Dry','Veg Manchurian Gravy','Chilli Paneer Dry','Chilli Paneer Gravy','Honey Chilli Potato','Crispy Corn','Veg Spring Rolls','Chinese Bhel','Veg Momos','Steamed Momos','Fried Momos']
const chineseCombos = ['Hakka Noodles + Veg Manchurian','Fried Rice + Manchurian Gravy','Chilli Paneer + Fried Rice','Momos + Beverage']
const americanItems = ['Classic Veg Burger','Crispy Veg Burger','Cheese Burger','Paneer Burger','Veg Cheese Sandwich','Grilled Cheese Sandwich','Club Sandwich','Mushroom Sandwich','French Fries','Peri Peri Fries','Loaded Cheese Fries','Potato Wedges','Onion Rings','Mac and Cheese','Veg Hot Dog','American Veg Wrap','BBQ Paneer Burger']
const americanCombos = ['Burger + French Fries','Sandwich + Cold Beverage','Loaded Fries + Beverage','Burger + Fries + Beverage']
const indianItems = ['Chole Bhature','Aloo Paratha','Paneer Paratha','Poori Bhaji','Pav Bhaji','Vada Pav','Samosa','Kachori','Poha','Idli Sambar','Masala Dosa','Mysore Masala Dosa','Veg Uttapam','Paneer Butter Masala','Kadai Paneer','Dal Makhani','Chole Masala','Rajma Chawal','Veg Biryani','Jeera Rice','Mini Veg Thali']
const indianCombos = ['Pav Bhaji + Beverage','Chole Bhature + Lassi','Aloo Paratha + Curd + Pickle','Masala Dosa + Filter Coffee','Rajma Chawal Combo','Mini Indian Thali']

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
          <Route path="/menu/multicuisine/mexican" element={<Navigate to="/menu/mexican" replace />} />
          <Route path="/menu/multicuisine/italian" element={<Navigate to="/menu/italian" replace />} />
          <Route path="/menu/multicuisine/chinese" element={<Navigate to="/menu/chinese" replace />} />
          <Route path="/menu/multicuisine/american" element={<Navigate to="/menu/american" replace />} />
          <Route path="/menu/mexican" element={<MexicanLanding />} />
          <Route path="/menu/mexican/:categorySlug" element={<MexicanCategoryMenu />} />
          <Route path="/menu/italian" element={<ItalianLanding />} />
          <Route path="/menu/italian/:categorySlug" element={<ItalianCategoryMenu />} />
          <Route path="/menu/chinese" element={<CuisineMenu cuisine="Chinese" eyebrow="The full Chinese menu" title="Pick a favourite." description="Wok-tossed favourites, crisp bites, and generous vegetarian comfort." items={chineseItems} combos={chineseCombos} palette="red" />} />
          <Route path="/menu/american" element={<CuisineMenu cuisine="American" eyebrow="The full American menu" title="Pick a favourite." description="Big-hearted burgers, sandwiches, fries, and café classics." items={americanItems} combos={americanCombos} palette="blue" />} />
          <Route path="/menu/indian" element={<CuisineMenu cuisine="Indian" eyebrow="The full Indian menu" title="Pick a favourite." description="Home-style favourites, crisp street bites, and comforting plates." items={indianItems} combos={indianCombos} palette="yellow" />} />
          <Route path="/cart" element={<Cart />} />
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
      <CartProvider>
        <BrowserRouter>
          <SiteLayout />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
