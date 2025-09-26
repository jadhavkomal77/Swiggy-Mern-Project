
import React from 'react';

const Menu = () => {
    const menuItems = [
        {
            img: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/da8429720566b8992d5c1c6bfeecdd2c',
            title: 'Melts Meal for 1 with Fries - Veg',
            price: 259,
            description: 'Serves 1 | Choose your favourite Melts & Fries.',
            details: [
                'Cheezy Cheese Veg Melts : (296 Kcal/100g)',
                'Loaded BBQ Veg Melts : (255 Kcal/100g)',

            ],
        },
        {
            img: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/da8429720566b8992d5c1c6bfeecdd2c',
            title: 'Melts Meal for 1 with Fries - Veg',
            price: 259,
            description: 'Serves 1 | Choose your favourite Melts & Fries.',
            details: [
                'Cheezy Cheese Veg Melts : (296 Kcal/100g)',
                'Loaded BBQ Veg Melts : (255 Kcal/100g)',

            ],
        },
        {
            img: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/da8429720566b8992d5c1c6bfeecdd2c',
            title: 'Melts Meal for 1 with Fries - Veg',
            price: 259,
            description: 'Serves 1 | Choose your favourite Melts & Fries.',
            details: [
                'Cheezy Cheese Veg Melts : (296 Kcal/100g)',
                'Loaded BBQ Veg Melts : (255 Kcal/100g)',

            ],
        },
        {
            img: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/da8429720566b8992d5c1c6bfeecdd2c',
            title: 'Melts Meal for 1 with Fries - Veg',
            price: 259,
            description: 'Serves 1 | Choose your favourite Melts & Fries.',
            details: [
                'Cheezy Cheese Veg Melts : (296 Kcal/100g)',
                'Loaded BBQ Veg Melts : (255 Kcal/100g)',

            ],
        },
    ];

    return (
        <div className="bg-gray-100 min-h-screen flex flex-col items-center">
            <div className="container mx-auto py-12">
                <h1 className="text-4xl font-bold text-center mb-10 text-indigo-600">Menus</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {menuItems.map((item, index) => (
                        <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full h-48 object-cover object-center"
                            />
                            <div className="p-4">
                                <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
                                <p className="text-gray-600 mb-2">Costs: {item.price} rupees</p>
                                <p className="text-gray-700 mb-4">{item.description}</p>
                                <ul className="mb-4 space-y-1 text-gray-600">
                                    {item.details.map((detail, index) => (
                                        <li key={index}>{detail}</li>
                                    ))}
                                </ul>
                                <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-500 transition-colors duration-200">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Menu;
