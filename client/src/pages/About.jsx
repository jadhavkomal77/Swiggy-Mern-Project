
// import React, { useEffect, useState } from 'react';
// import { Link, useNavigate, useParams } from 'react-router-dom';
// import { MdOutlineStarBorder } from "react-icons/md";
// import { useDispatch } from 'react-redux';
// import { useGetProductMenuQuery } from '../redux/apis/productApi';
// import { info } from '../redux/slices/admin.slice';


// const About = () => {

//     const { hid } = useParams()
//     const { data, isLoading, error } = useGetProductMenuQuery(hid)
//     const navigate = useNavigate();
//     const dispatch = useDispatch();
//     console.log(hid);
//     console.log(data);


//     return (
//         <section className="max-w-7xl mx-auto p-6 mt-10">
//             <h1 className="text-3xl font-bold text-center mb-8">
//                 Order food online in Smbhajinagar
//             </h1>


//             <div className="grid mt-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                 {data && data.map((item) => (
//                     <div key={item.id} className="rounded-lg shadow-lg overflow-hidden flex flex-col items-center">
//                         <img
//                             // src={`${import.meta.env.VITE_BACKEND_URL}/${item.hero}`}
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
//                             <div className="text-lg text-start mb-3 w-full mt-2">
//                                 ₹ {item.price}
//                             </div>
//                             <div className="text-md text-gray-600 mb-3 w-full mt-2">
//                                 {item.location}
//                             </div>
//                         </div>
//                         <div className='pb-10 ml-28'>
//                             <Link to="/details">
//                                 <button className="btn btn-primary" onClick={() => dispatch(info(item))}>View Product</button>
//                             </Link>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// export default About;



// import React from 'react';
// import { Link, useParams } from 'react-router-dom';
// import { MdOutlineStar } from "react-icons/md";
// import { useDispatch } from 'react-redux';
// import { useGetProductMenuQuery } from '../redux/apis/productApi';
// import { info } from '../redux/slices/admin.slice';

// const About = () => {
//     const { hid } = useParams();
//     const { data, isLoading, error } = useGetProductMenuQuery(hid);
//     const dispatch = useDispatch();

//     if (isLoading) return <p className="text-center mt-20 text-lg">Loading products...</p>;
//     if (error) return <p className="text-center mt-20 text-red-500">Error fetching products!</p>;
//     if (!data || data.length === 0) return <p className="text-center mt-20 text-gray-600">No products found!</p>;

//     return (
//         <section className="max-w-7xl mx-auto p-4 sm:p-6 mt-10">
//             <h1 className="text-3xl sm:text-4xl font-bold text-center mb-8">
//                 Order food online in Sambhajinagar
//             </h1>

//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                 {data.map((item) => (
//                     <div
//                         key={item._id}
//                         className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
//                     >
//                         {/* Product Image */}
//                         <div className="relative w-full h-48 overflow-hidden">
//                             <img
//                                 src={item.hero || "https://via.placeholder.com/300x200?text=No+Image"}
//                                 alt={item.name || "Product Image"}
//                                 className="w-full h-full object-cover"
//                             />
//                         </div>

//                         {/* Product Info */}
//                         <div className="p-4 flex flex-col gap-2 flex-1">
//                             <h2 className="text-lg sm:text-xl font-semibold">{item.name || "Unknown Product"}</h2>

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

//                             {/* Price & Location */}
//                             <div className="flex justify-between items-center mt-1">
//                                 <span className="text-lg font-medium">₹ {item.price || "N/A"}</span>
//                                 <span className="text-sm text-gray-500">{item.location || "Unknown Location"}</span>
//                             </div>

//                             {/* View Product Button */}
//                             <div className="mt-3">
//                                 <Link to="/details">
//                                     <button
//                                         className="btn btn-primary w-full"
//                                         onClick={() => dispatch(info(item))}
//                                     >
//                                         View Product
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

// export default About;


import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { useGetProductMenuQuery } from '../redux/apis/productApi';
import { info } from '../redux/slices/admin.slice';

const About = () => {
    const { hid } = useParams();
    const { data, isLoading, error } = useGetProductMenuQuery(hid);
    const dispatch = useDispatch();

    if (isLoading) return <p className="text-center mt-20 text-lg text-gray-700">Loading products...</p>;
    if (error) return <p className="text-center mt-20 text-red-500">Error fetching products!</p>;
    if (!data || data.length === 0) return <p className="text-center mt-20 text-gray-600">No products found!</p>;

    const renderStars = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const halfStar = rating - fullStars >= 0.5;
        const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

        for (let i = 0; i < fullStars; i++) stars.push(<FaStar key={`full-${i}`} className="text-yellow-400" />);
        if (halfStar) stars.push(<FaStarHalfAlt key="half" className="text-yellow-400" />);
        for (let i = 0; i < emptyStars; i++) stars.push(<FaRegStar key={`empty-${i}`} className="text-yellow-400 opacity-40" />);
        return stars;
    };

    return (
        <section className="max-w-7xl mx-auto p-4 sm:p-6 mt-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-center mb-8 text-gray-800">
                {data[0]?.restaurantName || "Restaurant"} Menu
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {data.map((item) => (
                    <div
                        key={item._id}
                        className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                    >
                        {/* Image */}
                        <div className="relative w-full h-48 overflow-hidden">
                            <img
                                src={item.hero || "https://via.placeholder.com/300x200?text=No+Image"}
                                alt={item.name || "Product Image"}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Info */}
                        <div className="p-4 flex flex-col gap-2 flex-1">
                            <h2 className="text-lg sm:text-xl font-semibold">{item.name || "Unnamed Dish"}</h2>

                            <p className="text-gray-600 text-sm sm:text-base line-clamp-3 hover:line-clamp-none transition-all duration-300">
                                {item.desc || "Delicious dish served fresh. Enjoy our signature recipes."}
                            </p>

                            <div className="flex items-center gap-1 mt-1">
                                {renderStars(item.rating || 0)}
                                <span className="text-gray-600 text-sm ml-2">{(item.rating || 0).toFixed(1)}</span>
                            </div>

                            <div className="flex justify-between items-center mt-1">
                                <span className="text-lg font-medium">₹ {item.price || "N/A"}</span>
                                <span className="text-xs bg-gray-200 px-2 py-1 rounded-md">{item.cuisine || "Various"}</span>
                            </div>

                            {/* Orange Button */}
                            <div className="mt-3">
                                <Link to="/details">
                                    <button
                                        className="btn bg-orange-500 text-white w-full hover:bg-orange-600 transition-colors"
                                        onClick={() => dispatch(info(item))}
                                    >
                                        View Product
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

export default About;

