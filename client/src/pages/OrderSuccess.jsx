

import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8 lg:p-10">
            <div className="bg-white p-6 sm:p-8 md:p-10 lg:p-12 rounded-2xl shadow-2xl text-center max-w-lg w-full">

                {/* Success Icon */}
                <div className="flex justify-center">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full bg-gradient-to-r from-green-600 to-green-600 flex items-center justify-center shadow-lg">
                        <svg className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm4.707-11.293a1 1 0 00-1.414-1.414L9 10.586 6.707 8.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l6-6z" clipRule="evenodd" />
                        </svg>
                    </div>
                </div>

                {/* Title & Message */}
                <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900">
                    Order Placed Successfully!
                </h2>
                <p className="mt-2 text-gray-600 text-md sm:text-lg">
                    Thank you for your purchase.
                </p>

                {/* Explore More Button */}
                <Link to="/">
                    <button className="mt-6 px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg transition-all transform hover:scale-105">
                        Explore More Menu
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default OrderSuccess;
