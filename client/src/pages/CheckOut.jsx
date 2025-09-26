// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { Link, useNavigate } from 'react-router-dom';
// import { AiFillDelete } from "react-icons/ai";
// import { EmptyCart, removeToCart } from '../redux/slices/admin.slice';
// import { usePlaceOrderMutation } from '../redux/apis/orderApi';
// import { toast } from 'react-toastify';

// function CheckOut() {

//     const { cart } = useSelector(state => state.productdetail)
//     const dispatch = useDispatch()
//     const [placeorder, { isSuccess, isLoading, isError, error }] = usePlaceOrderMutation()
//     const { user } = useSelector(state => state.auth)
//     console.log(cart);
//     const navigate = useNavigate()

//     const handlePlaceOrder = () => {
//         const products = cart.map(item => item._id)
//         placeorder({ products, user: user._id })
//     }

//     useEffect(() => {
//         if (isSuccess) {
//             navigate("/success")
//             toast.success("Place Order Success", { theme: "dark", position: "top-left" })
//             dispatch(EmptyCart())
//         }
//     }, [isSuccess])


//     const total = cart.reduce((acc, item) => acc + Number(item.price), 0);

//     return (
//         <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
//             <div className="max-w-4xl w-full bg-white shadow-lg p-4 rounded-lg">
//                 <h1 className="text-3xl text-center font-bold mb-6">Checkout</h1>

//                 <div className="mb-6">

//                     <div className='flex justify-between mx-14'>
//                         <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
//                         <button onClick={e => dispatch(EmptyCart())} className="btn btn-success">EmptyCart</button>
//                     </div>

//                     {
//                         cart && cart.map(item =>
//                             <div key={item.id} className="bg-gray-50 p-4 rounded-lg shadow-sm mb-4 flex flex-col sm:flex-row items-center">

//                                 <img src={item.hero} alt={item.name} className="w-24 h-24 object-cover rounded-md mb-4 sm:mb-0 sm:mr-4" />
//                                 {/* <img src={`https://swiggy-i32l.onrender.com/${item.hero}`} alt={item.name} className="w-24 h-24 object-cover rounded-md mb-4 sm:mb-0 sm:mr-4" /> */}
//                                 <div className="flex flex-col sm:flex-row sm:justify-between w-full">
//                                     <div>
//                                         <span className="font-medium">{item.name}</span>
//                                         <span className="text-sm text-gray-600 block">{item.description}</span>
//                                         <span className="mt-2 block">${item.price}</span>
//                                     </div>
//                                     <button onClick={e => dispatch(removeToCart(item._id))} className="btn btn-primary hover:bg-red-600"><AiFillDelete /></button>

//                                 </div>
//                             </div>)
//                     }

//                     <div className="border-t border-gray-300 mt-4 pt-2 flex justify-between items-center">
//                         <span className="font-semibold text-xl">Total: ${total.toFixed(2)}</span>
//                     </div>
//                     <div className='text-end'>
//                         {
//                             cart && cart.length === 0 ? "" : <button onClick={handlePlaceOrder} className="btn me-16 btn-primary mt-6">Place Order</button>
//                         }

//                     </div>
//                 </div>


//             </div>
//         </div>
//     );
// }

// export default CheckOut;


import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { AiFillDelete } from "react-icons/ai";
import { EmptyCart, removeToCart } from '../redux/slices/admin.slice';
import { usePlaceOrderMutation } from '../redux/apis/orderApi';
import { toast } from 'react-toastify';

function CheckOut() {
    const { cart } = useSelector(state => state.productdetail)
    const dispatch = useDispatch()
    const [placeorder, { isSuccess }] = usePlaceOrderMutation()
    const { user } = useSelector(state => state.auth)
    const navigate = useNavigate()

    const handlePlaceOrder = () => {
        const products = cart.map(item => item._id)
        placeorder({ products, user: user._id })
    }

    useEffect(() => {
        if (isSuccess) {
            navigate("/success")
            toast.success("Order Placed Successfully!", { theme: "dark", position: "top-right", autoClose: 2000 })
            dispatch(EmptyCart())
        }
    }, [isSuccess])

    const total = cart.reduce((acc, item) => acc + Number(item.price), 0);

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 sm:p-6">
            <div className="max-w-4xl w-full bg-white shadow-lg p-4 sm:p-6 rounded-lg">
                <h1 className="text-2xl sm:text-3xl text-center font-bold mb-6 text-gray-800">Checkout</h1>

                {cart && cart.length > 0 ? (
                    <>
                        {/* Order Header */}
                        <div className='flex flex-col sm:flex-row justify-between items-center mb-4'>
                            <h2 className="text-xl font-semibold mb-2 sm:mb-0">Order Summary</h2>
                            <button
                                onClick={() => dispatch(EmptyCart())}
                                className="btn w-full sm:w-auto px-6 py-2 rounded-lg font-medium text-white bg-green-500 hover:bg-green-600 transition-colors shadow-md"
                            >
                                Empty Cart
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex flex-col gap-4">
                            {cart.map(item => (
                                <div
                                    key={item._id}
                                    className="bg-white p-4 rounded-lg shadow-md flex flex-col sm:flex-row items-center sm:items-start hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                                >
                                    <img src={item.hero} alt={item.name} className="w-24 h-24 object-cover rounded-md mb-4 sm:mb-0 sm:mr-4" />
                                    <div className="flex flex-col sm:flex-row sm:justify-between w-full">
                                        <div className="flex-1">
                                            <span className="font-medium text-gray-900">{item.name}</span>
                                            <span className="text-sm text-gray-600 block">{item.description || "-"}</span>
                                            <span className="mt-2 block font-semibold">₹ {item.price}</span>
                                        </div>
                                        <button
                                            onClick={() => dispatch(removeToCart(item._id))}
                                            className="btn mt-2 sm:mt-0 sm:ml-4 w-full sm:w-auto px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white flex justify-center items-center gap-2 transition-colors shadow"
                                        >
                                            <AiFillDelete /> Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Total & Place Order */}
                        <div className="border-t border-gray-300 mt-6 pt-4 flex flex-col sm:flex-row justify-between items-center">
                            <span className="font-semibold text-xl text-gray-800">Total: ₹ {total.toFixed(2)}</span>
                            <button
                                onClick={handlePlaceOrder}
                                className="btn mt-4 sm:mt-0 w-full sm:w-auto px-6 py-3 rounded-lg font-semibold text-white bg-orange-500 hover:bg-orange-700 shadow-md hover:shadow-lg transition-all duration-300"
                            >
                                Place Order
                            </button>
                        </div>


                    </>
                ) : (
                    // If cart is empty
                    <div className="flex flex-col items-center justify-center gap-6 py-20">
                        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">Your cart is empty!</h2>
                        <Link to="/">
                            <button className="btn w-48 sm:w-64 px-6 py-2 rounded-lg font-medium text-white bg-green-500 hover:bg-green-600 shadow-md transition-colors">
                                Back to Home
                            </button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CheckOut;

