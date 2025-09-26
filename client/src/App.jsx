import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import About from './pages/About';
import Register from './pages/Register';
import Details from './pages/Details';
import AllRoute from './pages/AllRoute';
import Login from './pages/Login';
import CheckOut from './pages/CheckOut';
import { ToastContainer } from 'react-toastify'
import "react-toastify/ReactToastify.min.css"
import OrderSuccess from './pages/OrderSuccess';
import UsersDashboard from './components/UsersDashboard';
import AdminDashboard from './components/AdminDashboard';
import AdminNavbar from './components/AdminNavbar';
import Hotels from './pages/Hotels';
import HotelRegister from './components/HotelRegister';
import HotelLogin from './components/HotelLogin';
import HotelProduct from './components/HotelProduct';
import HotelNavbar from './components/HotelNavbar';
import AdminHotels from './components/AdminHotels';
import Protected from './share/Protected';
import HotelProtected from './share/HotelProtected';
import EmptyCart from './pages/EmptyCart';


const App = () => {

  return <>
    <ToastContainer />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AllRoute />} />
        <Route path="/about/:hid" element={<About />} />
        <Route path="/home" element={<Hotels />} />

        <Route path="/details" element={<Details />} />
        <Route path="/register" element={<Register />} />
        <Route path="/emptycart" element={<EmptyCart />} />

        <Route path="/hotellogin" element={<HotelLogin />} />
        <Route path="/hotelregister" element={<HotelRegister />} />

        <Route path="/login" element={<Login />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/success" element={<OrderSuccess />} />
        <Route path="/hotelproduct" element={<HotelProduct />} />


        <Route path='/admin' element={<> <Protected compo={<> <AdminNavbar /> <Outlet /> </>} /> </>}>
          <Route index element={<AdminDashboard />} />
          {/* <Route path='product' index element={<HotelProduct />} /> */}
          <Route path='users' element={<UsersDashboard />} />
          <Route path='hotel' element={<AdminHotels />} />
        </Route>

        <Route path='/hotel' element={<><HotelProtected compo={<> <HotelNavbar /> <Outlet /> </>} /></>}>
          <Route index element={<HotelProduct />} />
          {/* <Route path='users' index element={<UsersDashboard />} /> */}
        </Route>

      </Routes>

    </BrowserRouter>
  </>
};

export default App;

