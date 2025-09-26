// import React, { useEffect, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { MdOutlineStarBorder } from "react-icons/md";
// import { useDispatch } from 'react-redux';
// import { info } from '../redux/slices/admin.slice';
// import { useGethotelsQuery } from '../redux/apis/hotelDashApi';


// const Hotels = () => {
//     const { data, isLoading, error } = useGethotelsQuery();
//     const navigate = useNavigate();
//     const dispatch = useDispatch();
//     console.log(data);

//     return (
//         <section className="max-w-7xl mx-auto p-6 mt-10">
//             <h1 className="text-3xl font-bold text-center mb-8">
//                 Restaurants with online food delivery in Smbhajinagar
//             </h1>

//             <div className="grid mt-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                 {data && data.map((item) => (
//                     <div key={item.id} className="rounded-lg shadow-lg overflow-hidden flex flex-col items-center">
//                         <img
//                             // src={`https://swiggy-i32l.onrender.com/${item.hero}`}
//                             src={item.hero}
//                             alt={item.name}
//                             className="w-full h-48 object-cover mb-4 cursor-pointer"

//                         />
//                         <div className="w-full flex justify-around">
//                             <h2 className="text-xl font-bold">{item.name}</h2>
//                             <div className="text-md text-gray-600 inline-flex items-center">
//                                 <span className="rounded-md bg-green-500 px-2 flex items-center py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10">
//                                     4.3{item.rating}<MdOutlineStarBorder />
//                                 </span>
//                             </div>
//                         </div>
//                         <div className='flex gap-20'>
//                             {/* <div className="text-lg text-start mb-3 w-full mt-2">
//                                 ₹ {item.price}
//                             </div> */}
//                             <div className="text-md text-gray-600 mb-3 me-24 w-full mt-2">
//                                 {item.location}
//                             </div>
//                         </div>
//                         <div className='pb-10 ml-28'>
//                             <Link to={`/about/${item._id} `}>
//                                 <button className="btn btn-primary"
//                                     onClick={() => dispatch(info(item))}>View Dish</button>
//                             </Link>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// export default Hotels;


// import React from 'react';
// import { Link } from 'react-router-dom';
// import { MdOutlineStar } from "react-icons/md";
// import { useDispatch } from 'react-redux';
// import { info } from '../redux/slices/admin.slice';
// import { useGethotelsQuery } from '../redux/apis/hotelDashApi';

// const Hotels = () => {
//     const { data, isLoading, error } = useGethotelsQuery();
//     const dispatch = useDispatch();

//     if (isLoading) return <p className="text-center mt-20 text-lg">Loading hotels...</p>;
//     if (error) return <p className="text-center mt-20 text-red-500">Error fetching hotels!</p>;
//     if (!data || data.length === 0) return <p className="text-center mt-20 text-gray-600">No hotels found!</p>;

//     return (
//         <section className="max-w-7xl mx-auto p-4 sm:p-6 mt-10">
//             <h1 className="text-3xl sm:text-4xl font-bold text-center mb-8">
//                 Restaurants with Online Food Delivery in Sambhajinagar
//             </h1>

//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                 {data.map((item) => (
//                     <div
//                         key={item._id}
//                         className="rounded-lg shadow-lg overflow-hidden flex flex-col bg-white hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
//                     >
//                         {/* Image */}
//                         <div className="relative w-full h-48 overflow-hidden">
//                             <img
//                                 src={item.hero || "https://via.placeholder.com/300x200?text=No+Image"}
//                                 alt={item.name || "Hotel Image"}
//                                 className="w-full h-full object-cover"
//                             />
//                         </div>

//                         {/* Hotel Info */}
//                         <div className="p-4 flex flex-col gap-2">
//                             {/* Name */}
//                             <h2 className="text-lg sm:text-xl font-bold">{item.name || "Unknown Hotel"}</h2>

//                             {/* Description */}
//                             <p className="text-sm sm:text-md text-gray-600">
//                                 {item.desc || "Delicious dishes served fresh and hot. Fast delivery guaranteed!"}
//                             </p>

//                             {/* Ratings */}
//                             <div className="flex items-center gap-1">
//                                 {Array(5).fill(0).map((_, i) => (
//                                     <MdOutlineStar
//                                         key={i}
//                                         className={`text-yellow-400 ${i < Math.round(item.rating || 0) ? 'opacity-100' : 'opacity-30'}`}
//                                     />
//                                 ))}
//                                 <span className="text-sm text-gray-600 ml-2">{(item.rating || 0).toFixed(1)}</span>
//                             </div>

//                             {/* Badges */}
//                             <div className="flex flex-wrap gap-2 mt-2">
//                                 <span className="text-xs bg-gray-200 px-2 py-1 rounded-md">{item.location || "Unknown Location"}</span>
//                                 <span className="text-xs bg-gray-200 px-2 py-1 rounded-md">{item.cuisine || "Various Cuisines"}</span>
//                                 <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-md">{item.delivery || "N/A"}</span>
//                                 <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-md">{item.discount || "No discount"}</span>
//                             </div>

//                             {/* View Dish Button */}
//                             <div className="mt-3">
//                                 <Link to={`/about/${item._id}`}>
//                                     <button
//                                         className="btn btn-primary w-full"
//                                         onClick={() => dispatch(info(item))}
//                                     >
//                                         View Dish
//                                     </button>
//                                 </Link>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// export default Hotels;


// import React from 'react';
// import { Link } from 'react-router-dom';
// import { MdOutlineStar } from "react-icons/md";
// import { useDispatch } from 'react-redux';
// import { info } from '../redux/slices/admin.slice';
// import { useGethotelsQuery } from '../redux/apis/hotelDashApi';

// const Hotels = () => {
//     const { data, isLoading, error } = useGethotelsQuery();
//     const dispatch = useDispatch();

//     if (isLoading) return <p className="text-center mt-20 text-lg">Loading hotels...</p>;
//     if (error) return <p className="text-center mt-20 text-red-500">Error fetching hotels!</p>;
//     if (!data || data.length === 0) return <p className="text-center mt-20 text-gray-600">No hotels found!</p>;

//     return (
//         <section className="max-w-7xl mx-auto p-4 sm:p-6 mt-10">
//             <h1 className="text-3xl sm:text-4xl font-bold text-center mb-8">
//                 Restaurants with Online Food Delivery in Sambhajinagar
//             </h1>

//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                 {data.map((item) => (
//                     <div
//                         key={item._id}
//                         className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 hover:shadow-2xl transition-all duration-300"
//                     >
//                         {/* Image */}
//                         <div className="relative w-full h-48 overflow-hidden">
//                             <img
//                                 src={item.hero || "https://via.placeholder.com/300x200?text=No+Image"}
//                                 alt={item.name || "Hotel Image"}
//                                 className="w-full h-full object-cover"
//                             />
//                         </div>

//                         {/* Info */}
//                         <div className="p-4 flex flex-col gap-2 flex-1">
//                             {/* Name */}
//                             <h2 className="text-lg sm:text-xl font-semibold">{item.name || "Unknown Hotel"}</h2>

//                             {/* Description */}
//                             <p className="text-gray-600 text-sm sm:text-base line-clamp-3">
//                                 {item.desc || "Delicious dishes served fresh and hot. Fast delivery guaranteed!"}
//                             </p>

//                             {/* Rating */}
//                             <div className="flex items-center mt-1 gap-1">
//                                 {Array(5).fill(0).map((_, i) => (
//                                     <MdOutlineStar
//                                         key={i}
//                                         className={`text-yellow-400 ${i < Math.round(item.rating || 0) ? 'opacity-100' : 'opacity-30'}`}
//                                     />
//                                 ))}
//                                 <span className="text-gray-600 text-sm ml-2">{(item.rating || 0).toFixed(1)}</span>
//                             </div>

//                             {/* Badges */}
//                             <div className="flex flex-wrap gap-2 mt-2">
//                                 <span className="text-xs bg-gray-200 px-2 py-1 rounded-md">{item.location || "Unknown Location"}</span>
//                                 <span className="text-xs bg-gray-200 px-2 py-1 rounded-md">{item.cuisine || "Various Cuisines"}</span>
//                                 <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-md">{item.delivery || "N/A"}</span>
//                                 <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-md">{item.discount || "No discount"}</span>
//                             </div>

//                             {/* View Dish Button */}
//                             <div className="mt-3">
//                                 <Link to={`/about/${item._id}`}>
//                                     <button
//                                         className="btn btn-primary w-full"
//                                         onClick={() => dispatch(info(item))}
//                                     >
//                                         View Dish
//                                     </button>
//                                 </Link>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// export default Hotels;

import React from 'react';
import { Link } from 'react-router-dom';
import { MdOutlineStar } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { info } from '../redux/slices/admin.slice';
import { useGethotelsQuery } from '../redux/apis/hotelDashApi';

const Hotels = () => {
    const { data, isLoading, error } = useGethotelsQuery();
    const dispatch = useDispatch();

    // Loading state
    if (isLoading) return <p className="text-center mt-20 text-lg text-gray-700">Loading hotels...</p>;

    // Error state
    if (error) return <p className="text-center mt-20 text-red-500">Error fetching hotels! Please try again later.</p>;

    // Empty data state
    if (!data || data.length === 0) return <p className="text-center mt-20 text-gray-600">No hotels found!</p>;

    return (
        <section className="max-w-7xl mx-auto p-4 sm:p-6 mt-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-center mb-10 text-gray-800">
                Restaurants with Online Food Delivery in Sambhajinagar
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {data.map((item) => (
                    <div
                        key={item._id}
                        className="flex flex-col bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 hover:shadow-2xl transition-all duration-300"
                    >
                        {/* Hotel Image */}
                        <div className="relative w-full h-48 overflow-hidden">
                            <img
                                src={item.hero || "https://via.placeholder.com/300x200?text=No+Image"}
                                alt={item.name || "Hotel Image"}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Hotel Info */}
                        <div className="p-4 flex flex-col gap-2 flex-1">
                            {/* Name */}
                            <h2 className="text-lg sm:text-xl font-bold text-gray-900 hover:text-orange-500 transition-colors cursor-pointer">
                                {item.name || "Unknown Hotel"}
                            </h2>

                            {/* Description */}
                            <p className="text-gray-700 text-sm sm:text-base line-clamp-3 hover:line-clamp-none transition-all duration-300">
                                {item.desc || "Delicious dishes served fresh and hot. Fast delivery guaranteed!"}
                            </p>

                            {/* Rating */}
                            <div className="flex items-center mt-2 gap-1">
                                {Array(5).fill(0).map((_, i) => (
                                    <MdOutlineStar
                                        key={i}
                                        className={`text-yellow-400 ${i < Math.round(item.rating || 0) ? 'opacity-100 scale-110' : 'opacity-30 scale-90'} transition-transform`}
                                    />
                                ))}
                                <span className="text-gray-600 text-sm ml-2 font-medium">{(item.rating || 0).toFixed(1)}</span>
                            </div>

                            {/* Badges */}
                            <div className="flex flex-wrap gap-2 mt-2">
                                <span className="text-xs bg-gray-200 px-2 py-1 rounded-md">{item.location || "Unknown Location"}</span>
                                <span className="text-xs bg-gray-200 px-2 py-1 rounded-md">{item.cuisine || "Various Cuisines"}</span>
                                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-md">{item.delivery || "N/A"}</span>
                                <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-md">{item.discount || "No discount"}</span>
                            </div>

                            {/* View Dish Button */}
                            <div className="mt-3">
                                <Link to={`/about/${item._id}`}>
                                    <button
                                        className="btn bg-orange-500 text-white w-full hover:bg-orange-700 transition-colors"
                                        onClick={() => dispatch(info(item))}
                                    >
                                        View Dish
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Hotels;



