import React from 'react';

const Home = () => {
    const images = [
        "https://b.zmtcdn.com/data/o2_assets/d0bd7c9405ac87f6aa65e31fe55800941632716575.png",
        "https://b.zmtcdn.com/data/dish_images/ccb7dc2ba2b054419f805da7f05704471634886169.png",
        "https://b.zmtcdn.com/data/o2_assets/37df381734b24f138af4a84fd7e4d4ec1716558578.jpeg",
        "https://b.zmtcdn.com/data/dish_images/d5ab931c8c239271de45e1c159af94311634805744.png",
        "https://b.zmtcdn.com/data/dish_images/c2f22c42f7ba90d81440a88449f4e5891634806087.png",
        "https://b.zmtcdn.com/data/dish_images/e44c42ff4b60b025225c8691ef9735b11635781903.png",
        "https://b.zmtcdn.com/data/o2_assets/a2163bedb069e3069db0a88d7a3c848f1676534399.png",
        "https://b.zmtcdn.com/data/dish_images/91c554bcbbab049353a8808fc970e3b31615960315.png",
        "https://b.zmtcdn.com/data/o2_assets/fc641efbb73b10484257f295ef0b9b981634401116.png",
        "https://b.zmtcdn.com/data/o2_assets/52eb9796bb9bcf0eba64c643349e97211634401116.png",
        "https://b.zmtcdn.com/data/o2_assets/5dbdb72a48cf3192830232f6853735301632716604.png",
        "https://b.zmtcdn.com/data/o2_assets/019409fe8f838312214d9211be010ef31678798444.jpeg"
    ];

    return (
        <>
            {/* Hero Section */}
            <div className="relative">
                <img
                    src="https://b.zmtcdn.com/web_assets/81f3ff974d82520780078ba1cfbd453a1583259680.png"
                    alt=""
                    className="h-64 w-full sm:h-80 md:h-96 lg:h-[28rem] object-cover"
                />
                <h1 className="absolute inset-0 mt-20 sm:mt-24 md:mt-28 flex justify-center text-3xl sm:text-4xl md:text-5xl font-bold text-orange-500">
                    SWIGGY
                </h1>
                <h1 className="absolute inset-0 mt-16 sm:mt-20 md:mt-24 flex items-center justify-center text-xl sm:text-2xl md:text-3xl font-bold text-white">
                    Discover the best food & drinks in Chhatrapati Sambhaji Nagar
                </h1>
            </div>

            {/* Inspiration Section */}
            <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl text-center mt-10">
                Inspiration For Your First Order
            </h1>

            {/* Carousel Section */}
            <div className="carousel rounded-box mx-4 sm:mx-6 md:mx-8 lg:mx-10 h-36 sm:h-48 md:h-56 lg:h-64 mt-8 sm:mt-12 md:mt-16 gap-4 sm:gap-6 md:gap-8 lg:gap-10">
                {images.map((src, index) => (
                    <div className="carousel-item" key={index}>
                        <img
                            src={src}
                            alt={`carousel item ${index}`}
                            className="rounded-full object-cover"
                        />
                    </div>
                ))}
            </div>
        </>
    );
};

export default Home;
