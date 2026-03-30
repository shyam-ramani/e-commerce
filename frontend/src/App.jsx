import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import PlaceOrder from './pages/PlaceOrder'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Collection from './pages/Collection'
import Navbar from './components/Navbar'
import Logout from './pages/Logout'
import Footer from './components/Footer'
import Verify from './pages/Verify.jsx'
import { useContext } from 'react'
import { ShopContext } from './context/Shop.context.jsx'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Orders from './pages/Orders'
function App() {
  return (
    <div className="min-h-screen">
  <ToastContainer />
      <Navbar />

      {/* Only navbar spacing */}
      <div className="pt-20">
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/place-order" element={<PlaceOrder />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/login" element={<Login />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/verify" element={<Verify />} />
        </Routes>
      </div>

      <Footer />

    </div>
  );
}

export default App