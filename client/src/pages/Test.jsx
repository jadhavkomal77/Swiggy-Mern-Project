import React from 'react';

const Test = () => {
    const restaurants = {
        Sambhajinagar: [
            { name: 'Toit', description: 'Known for its craft beers and lively ambiance.' },
            { name: 'Karavalli', description: 'Renowned for its coastal cuisine.' },
            { name: 'Mavalli Tiffin Room (MTR)', description: 'A legendary spot for traditional South Indian breakfast.' },
        ],
        Pune: [
            { name: 'Shabree', description: 'Famous for its authentic Maharashtrian thali.' },
            { name: "Arthur's Theme", description: 'Offers European cuisine with a quirky twist.' },
            { name: 'Malaka Spice', description: 'Known for its Southeast Asian dishes.' },
        ],
        
    };

    const CityRestaurants = ({ city, restaurants }) => (
        <div className="mb-8">
            <h2 className="text-xl md:text-2xl font-bold mb-4">{city}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {restaurants.map((restaurant, index) => (
                    <div key={index} className="bg-white shadow-lg rounded-lg p-4 transition-transform transform hover:scale-105 hover:shadow-lg">
                        <h3 className="text-lg font-semibold mb-2">{restaurant.name}</h3>
                        <p className="text-gray-600">{restaurant.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="container mx-auto p-4 sm:p-6 md:p-8 lg:p-12">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-center">Explore Every Restaurant Near Me</h1>
            {Object.entries(restaurants).map(([city, restaurantList], index) => (
                <CityRestaurants key={index} city={city} restaurants={restaurantList} />
            ))}
        </div>
    );
};

export default Test;
