// import React from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { Link, useNavigate } from 'react-router-dom';
// import { FaArrowLeft } from "react-icons/fa";
// import { addToCart } from '../redux/slices/admin.slice';
// import Navbar from './Navbar';

// const Details = () => {
//     const { info } = useSelector(state => state.productdetail);
//     const dispatch = useDispatch()
//     const { user } = useSelector(state => state.auth)
//     const navigate = useNavigate()

//     return <>
//         <Navbar />
//         <section className="max-w-7xl mx-auto p-4 sm:p-6 h-full">
//             <Link to="/"><span><FaArrowLeft /></span></Link>
//             <h1 className='text-center font-semibold text-2xl sm:text-3xl'>Product Details</h1>
//             <div className='flex flex-col lg:flex-row gap-6 lg:gap-20 mt-7'>
//                 <div className='flex-1'>
//                     {/* {info && <img src={`${import.meta.env.VITE_BACKEND_URL}/${info.hero}`} alt={info.name} className="w-full sm:h-64 lg:h-[450px] object-cover mb-4" />} */}
//                     {info && <img src={info.hero} alt={info.name} className="w-full sm:h-64 lg:h-[450px] object-cover mb-4" />}
//                 </div>
//                 <div className='flex-1 px-6 sm:px-0 mt-8'>
//                     <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold">Name: {info && info.name}</h1>
//                     <div className="text-md sm:text-lg lg:text-xl mb-2 sm:mb-3">Price: {info && info.price}</div>
//                     <div className="text-sm sm:text-md lg:text-lg mb-2 sm:mb-3">Rating: 4.3 {info && info.rating}</div>
//                     <div className="text-sm sm:text-md lg:text-lg mb-2 sm:mb-3">Description: {info && info.desc}</div>
//                     <div className=' gap-28 mt-32 flex '>
//                         <Link to="/">
//                             <button className="btn btn-success"><span><FaArrowLeft /></span>Back</button>
//                         </Link>
//                         <button onClick={e => { user && user ? dispatch(addToCart(info)) : navigate("/login") }} className="btn btn-success">Add To Cart</button>
//                         {/* <button onClick={e => dispatch(addToCart(info))} className="btn btn-success">Add To Cart</button> */}
//                     </div>
//                 </div>
//             </div>
//         </section>
//     </>
// };

// export default Details;



import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft } from "react-icons/fa";
import { addToCart } from '../redux/slices/admin.slice';
import Navbar from './Navbar';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Details = () => {
    const { info } = useSelector(state => state.productdetail);
    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth);
    const navigate = useNavigate();

    const handleAddToCart = () => {
        if (!user) {
            navigate("/login");
            return;
        }
        dispatch(addToCart(info));
        toast.success(`${info.name} added to cart!`, {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
        });
    }

    return (
        <>
            <Navbar />
            <section className="max-w-7xl mx-auto p-4 sm:p-6 h-full">
                <Link to="/" className="flex items-center gap-1 text-sm sm:text-base md:text-lg font-medium mb-4 text-gray-700 hover:text-gray-900">
                    <FaArrowLeft /> Back to Products
                </Link>

                <h1 className="text-center font-bold text-2xl sm:text-3xl mb-6 text-gray-800">Product Details</h1>

                <div className="flex flex-col lg:flex-row gap-6 lg:gap-20">
                    <div className="flex-1">
                        {info ? (
                            <img
                                src={info.hero}
                                alt={info.name}
                                className="w-full sm:h-64 lg:h-[450px] object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
                            />
                        ) : (
                            <div className="w-full h-64 sm:h-64 lg:h-[450px] bg-gray-200 rounded-lg animate-pulse" />
                        )}
                    </div>

                    <div className="flex-1 px-0 sm:px-4 mt-6 lg:mt-0 flex flex-col justify-between">
                        <div>
                            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-2">{info?.name || "Loading..."}</h2>
                            <p className="text-md sm:text-lg lg:text-xl mb-2 font-medium">Price: ₹{info?.price || "-"}</p>
                            <p className="text-sm sm:text-md lg:text-lg mb-2 text-yellow-500 font-medium">Rating: {info?.rating || "N/A"} ⭐</p>
                            <p className="text-sm sm:text-md lg:text-lg mb-4 text-gray-600">{info?.desc || "No description available."}</p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-3 mt-4 sm:mt-6">
                            <Link to="/" className="w-full sm:w-auto">
                                <button className="btn bg-green-500 hover:bg-green-600 text-white w-full sm:w-auto flex justify-center items-center gap-2 transition-colors">
                                    <FaArrowLeft /> Back
                                </button>
                            </Link>

                            <button
                                onClick={handleAddToCart}
                                className="btn bg-orange-500 hover:bg-orange-700 text-white w-full sm:w-auto transition-colors"
                            >
                                Add To Cart
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Details;
