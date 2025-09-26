// import React from 'react'

// const Dashboard = () => {
//     return <>

//         <h1 className='font-bold text-4xl text-center mt-8'>Top brands for you</h1>

//         <div className="carousel rounded-box mx-10 h-48 mt-10 gap-12 ">
//             <div className="carousel-item ">
//                 <img
//                     src="https://b.zmtcdn.com/data/brand_creatives/logos/b531b7ae7b4435690df937125ffc8086_1704284982.png?output-format=webp"
//                     alt="" className='rounded-full' />

//             </div>
//             <div className="carousel-item">
//                 <img
//                     src="https://b.zmtcdn.com/data/brand_creatives/logos/4ce0a2b6f2e16d562a5b2860f9a6eba3_1675074804.png?output-format=webp"
//                     alt="" className='rounded-full' />

//             </div>
//             <div className="carousel-item">
//                 <img
//                     src="https://b.zmtcdn.com/data/brand_creatives/logos/463c69753b0ac0c0fa6646ed7500c7e41701520077.png?output-format=webp"
//                     alt="" className='rounded-full' />
//             </div>
//             <div className="carousel-item">
//                 <img
//                     src="https://b.zmtcdn.com/data/brand_creatives/logos/f2d981951b98b3586fb1c4793b1c1f791699460865.png?output-format=webp"
//                     alt="" className='rounded-full' />
//             </div>
//             <div className="carousel-item">
//                 <img
//                     src="https://b.zmtcdn.com/data/brand_creatives/logos/7c26cec5328c49e583876f3d0a747623_1707140569.png?output-format=webp"
//                     alt="" className='rounded-full' />

//             </div>

//             <div className="carousel-item">
//                 <img
//                     src="https://b.zmtcdn.com/data/brand_creatives/logos/5caf38856d23347b351bb7abf97134d3_1630422785.png?output-format=webp"
//                     alt="" className='rounded-full' />
//             </div>

//             <div className="carousel-item">
//                 <img
//                     src="https://b.zmtcdn.com/data/dish_images/91c554bcbbab049353a8808fc970e3b31615960315.png"
//                     alt="" className='rounded-full' />
//             </div>
//             <div className="carousel-item">
//                 <img
//                     src="https://b.zmtcdn.com/data/pictures/2/21057092/fdacb42157c56f651dca9706aa95e1e0_o2_featured_v2.jpg"
//                     alt="" className='rounded-full' />
//             </div>
//             <div className="carousel-item">
//                 <img
//                     src="https://b.zmtcdn.com/data/pictures/2/20415942/2b6044edbf3d50feaca40af3a3a46450_o2_featured_v2.jpg"
//                     alt="" className='rounded-full' />

//             </div>



//         </div>

//     </>
// }

// export default Dashboard


import React from 'react';

const Dashboard = () => {
    return (
        <>
            <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl text-center mt-6">
                Top brands for you
            </h1>

            <div className="carousel rounded-box mx-2 sm:mx-4 md:mx-6 lg:mx-8 h-28 sm:h-36 md:h-44 lg:h-48 mt-6 sm:mt-8 md:mt-10 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
                {[
                    "https://b.zmtcdn.com/data/brand_creatives/logos/b531b7ae7b4435690df937125ffc8086_1704284982.png?output-format=webp",
                    "https://b.zmtcdn.com/data/brand_creatives/logos/4ce0a2b6f2e16d562a5b2860f9a6eba3_1675074804.png?output-format=webp",
                    "https://b.zmtcdn.com/data/brand_creatives/logos/463c69753b0ac0c0fa6646ed7500c7e41701520077.png?output-format=webp",
                    "https://b.zmtcdn.com/data/brand_creatives/logos/f2d981951b98b3586fb1c4793b1c1f791699460865.png?output-format=webp",
                    "https://b.zmtcdn.com/data/brand_creatives/logos/7c26cec5328c49e583876f3d0a747623_1707140569.png?output-format=webp",
                    "https://b.zmtcdn.com/data/brand_creatives/logos/5caf38856d23347b351bb7abf97134d3_1630422785.png?output-format=webp",
                    "https://b.zmtcdn.com/data/dish_images/91c554bcbbab049353a8808fc970e3b31615960315.png",
                    "https://b.zmtcdn.com/data/pictures/2/21057092/fdacb42157c56f651dca9706aa95e1e0_o2_featured_v2.jpg",
                    "https://b.zmtcdn.com/data/pictures/2/20415942/2b6044edbf3d50feaca40af3a3a46450_o2_featured_v2.jpg"
                ].map((src, index) => (
                    <div className="carousel-item" key={index}>
                        <img src={src} alt={`brand ${index}`} className="rounded-full object-cover" />
                    </div>
                ))}
            </div>
        </>
    );
};

export default Dashboard;
