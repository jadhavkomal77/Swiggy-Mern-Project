// import React, { useEffect } from 'react';
// import { SiSwiggy } from "react-icons/si";
// import { IoPersonOutline } from "react-icons/io5";
// import { FiShoppingCart } from "react-icons/fi";
// import { IoSearchOutline } from "react-icons/io5";
// import { useSelector } from 'react-redux';
// import { Link } from 'react-router-dom';
// import { toast } from 'react-toastify'
// import { useAdminLogoutMutation } from '../redux/apis/adminApi';

// const Navbar = () => {
//     const { cart } = useSelector(state => state.productdetail);
//     const { user } = useSelector(state => state.auth);
//     const [logoutuser, { isSuccess, isError, isLoading, error }] = useAdminLogoutMutation();
//     useEffect(() => {
//         if (isSuccess) {
//             toast.success("Logout Success", { theme: "dark", position: "top-left" })
//             // navigate('/login');
//         }
//     }, [isSuccess])
//     return (
//         <div className="navbar bg-red-400 p-3 sm:p-4 md:p-6 lg:p-4 flex flex-wrap items-center justify-between">

//             <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
//                 <a className="btn btn-ghost text-lg sm:text-xl md:text-2xl lg:text-3xl flex items-center">
//                     <SiSwiggy className="text-2xl sm:text-3xl md:text-4xl" /> SWIGGY
//                 </a>
//             </div>

//             <div className="flex items-center gap-2 sm:gap-4 md:gap-6 lg:gap-8">

//                 <a className="btn btn-ghost text-base sm:text-lg md:text-xl lg:text-2xl flex items-center">
//                     <IoSearchOutline className="text-lg sm:text-xl md:text-2xl lg:text-3xl" /> Search
//                 </a>

//                 {user ? (
//                     <>
//                         <p className="text-sm sm:text-base md:text-lg lg:text-xl">Welcome {user.name}</p>
//                         <button
//                             onClick={logoutuser}
//                             className="btn btn-error text-xs sm:text-sm md:text-base lg:text-lg"
//                         >
//                             Logout
//                         </button>
//                     </>
//                 ) : (
//                     <>
//                         <Link
//                             className="btn btn-ghost text-sm sm:text-base md:text-lg lg:text-xl flex items-center"
//                             to="/register" >
//                             <IoPersonOutline className="text-lg sm:text-xl md:text-2xl lg:text-3xl" /> Sign In
//                         </Link>

//                         <Link
//                             className="btn btn-ghost text-sm sm:text-base md:text-lg lg:text-xl flex items-center"
//                             to="/hotelregister">
//                             <IoPersonOutline className="text-lg sm:text-xl md:text-2xl lg:text-3xl" /> Sign Hotel
//                         </Link>
//                     </>
//                 )}


//                 <Link
//                     to="/checkout"
//                     className="btn btn-ghost text-sm sm:text-base md:text-lg lg:text-xl flex items-center"
//                 >
//                     <FiShoppingCart className="text-lg sm:text-xl md:text-2xl lg:text-3xl" />
//                     {cart && cart.length > 0 && (
//                         <span className="ml-1 sm:ml-2 md:ml-3 lg:ml-4">{cart.length} Cart</span>
//                     )}
//                 </Link>
//             </div>
//         </div>
//     );
// };

// export default Navbar;




import React, { useEffect, useState } from 'react';
import { SiSwiggy } from "react-icons/si";
import { IoPersonOutline, IoSearchOutline } from "react-icons/io5";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAdminLogoutMutation } from '../redux/apis/adminApi';

const Navbar = () => {
    const { cart } = useSelector(state => state.productdetail);
    const { user } = useSelector(state => state.auth);
    const [logoutuser, { isSuccess }] = useAdminLogoutMutation();
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        if (isSuccess) {
            toast.success("Logout Success", { theme: "dark", position: "top-left" });
        }
    }, [isSuccess]);

    return (
        <nav className="bg-orange-500 text-white px-4 sm:px-8 md:px-16 py-3 sm:py-4 shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 font-bold text-xl sm:text-2xl md:text-3xl hover:opacity-90 transition-opacity">
                    <SiSwiggy className="text-2xl sm:text-3xl md:text-4xl" /> SWIGGY
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-4 lg:gap-6">
                    <Link className="flex items-center gap-1 hover:text-gray-100 transition-colors" to="#">
                        <IoSearchOutline /> Search
                    </Link>

                    {user ? (
                        <>
                            <span className="font-medium">Welcome, {user.name}</span>
                            <button
                                onClick={logoutuser}
                                className="bg-white text-orange-500 px-3 py-1 rounded-lg hover:bg-gray-100 transition"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link className="flex items-center gap-1 hover:text-gray-100 transition-colors" to="/register">
                                <IoPersonOutline /> Sign In
                            </Link>
                            <Link className="flex items-center gap-1 hover:text-gray-100 transition-colors" to="/hotelregister">
                                <IoPersonOutline /> Sign Hotel
                            </Link>
                        </>
                    )}

                    <Link className="flex items-center gap-1 hover:text-gray-100 transition-colors" to="/checkout">
                        <FiShoppingCart />
                        {cart && cart.length > 0 && <span> {cart.length} Cart</span>}
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden mt-3 flex flex-col gap-3 bg-orange-500 p-4 rounded-lg shadow-lg">
                    <Link className="flex items-center gap-1 hover:text-gray-100 transition-colors" to="#">
                        <IoSearchOutline /> Search
                    </Link>

                    {user ? (
                        <>
                            <span className="font-medium">Welcome, {user.name}</span>
                            <button
                                onClick={logoutuser}
                                className="bg-white text-orange-500 px-3 py-1 rounded-lg hover:bg-gray-100 transition"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link className="flex items-center gap-1 hover:text-gray-100 transition-colors" to="/register">
                                <IoPersonOutline /> Sign In
                            </Link>
                            <Link className="flex items-center gap-1 hover:text-gray-100 transition-colors" to="/hotelregister">
                                <IoPersonOutline /> Sign Hotel
                            </Link>
                        </>
                    )}

                    <Link className="flex items-center gap-1 hover:text-gray-100 transition-colors" to="/checkout">
                        <FiShoppingCart />
                        {cart && cart.length > 0 && <span> {cart.length} Cart</span>}
                    </Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
