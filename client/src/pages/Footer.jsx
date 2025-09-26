
// import React from 'react';
// import { FaTwitter, FaInstagramSquare, FaLinkedinIn, FaApple, FaGooglePlay, FaTelegram } from "react-icons/fa";
// import { IoLogoYoutube } from "react-icons/io";
// import { SiSwiggy } from "react-icons/si";

// const Footer = () => {
//     return (
//         <>
//             <div className="footer bg-base-200 text-base-content p-10 sm:p-14 md:p-20 lg:p-28 gap-6 flex flex-col md:flex-row flex-wrap">
//                 <nav className="flex flex-col md:w-1/5">
//                     <div>
//                         <h6 className="footer-title text-xl flex items-center gap-2"><SiSwiggy /> Swiggy</h6>
//                     </div>
//                     <a className="link link-hover">© 2024 Bundl Technologies Pvt. Ltd</a>
//                 </nav>

//                 <nav className="flex flex-col md:w-1/5">
//                     <h6 className="footer-title text-base">ABOUT SWIGGY</h6>
//                     <a className="link link-hover">Branding</a>
//                     <a className="link link-hover">Design</a>
//                     <a className="link link-hover">Marketing</a>
//                     <a className="link link-hover">Advertisement</a>
//                 </nav>
//                 {/*
//                 <nav className="flex flex-col md:w-1/5">
//                     <h6 className="footer-title text-base">Company</h6>
//                     <a className="link link-hover">About</a>
//                     <a className="link link-hover">Careers</a>
//                     <a className="link link-hover">Swiggy One</a>
//                     <a className="link link-hover">Swiggy Instamart</a>
//                 </nav> */}

//                 <nav className="flex flex-col md:w-1/5">
//                     <h6 className="footer-title text-base">Contact us</h6>
//                     <a className="link link-hover">Help & Support</a>
//                     <a className="link link-hover">Partner with us</a>
//                     <a className="link link-hover">Ride with us</a>
//                 </nav>

//                 <form className="flex flex-col md:w-1/5">
//                     <h6 className="footer-title text-base">SOCIAL LINKS</h6>
//                     <div className="form-control w-full">
//                         <div className="flex gap-4 justify-center md:justify-start">
//                             <span><FaTwitter /></span>
//                             <span><FaInstagramSquare /></span>
//                             <span><IoLogoYoutube /></span>
//                             <span><FaLinkedinIn /></span>
//                             <span><FaTelegram /></span>
//                         </div>
//                         <div className="mt-8">
//                             <button className="btn bg-slate-800 text-white w-full flex justify-center items-center gap-2">
//                                 <FaApple className="text-3xl" />
//                                 <div>
//                                     <p className="text-xs">Download on the</p>
//                                     <p className="text-sm">App Store</p>
//                                 </div>
//                             </button>
//                         </div>
//                         <div className="mt-4">
//                             <button className="btn bg-slate-800 text-white w-full flex justify-center items-center gap-2">
//                                 <FaGooglePlay className="text-3xl" />
//                                 <div>
//                                     <p className="text-xs">GET IT ON</p>
//                                     <p className="text-sm">Google Play</p>
//                                 </div>
//                             </button>
//                         </div>
//                     </div>
//                 </form>
//             </div>
//         </>
//     );
// };

// export default Footer;


import React from 'react';
import { FaTwitter, FaInstagramSquare, FaLinkedinIn, FaApple, FaGooglePlay, FaTelegram } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { SiSwiggy } from "react-icons/si";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-200 px-6 sm:px-12 md:px-20 py-12 sm:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">

                {/* Brand Section */}
                <div className="flex flex-col gap-4">
                    <h6 className="text-2xl font-bold flex items-center gap-2 text-orange-500"><SiSwiggy /> Swiggy</h6>
                    <p className="text-sm">&copy; 2024 Bundl Technologies Pvt. Ltd</p>
                </div>

                {/* About Swiggy */}
                <div className="flex flex-col gap-2">
                    <h6 className="text-lg font-semibold">ABOUT SWIGGY</h6>
                    <a href="#" className="link-hover hover:text-orange-400 transition-colors">Branding</a>
                    <a href="#" className="link-hover hover:text-orange-400 transition-colors">Design</a>
                    <a href="#" className="link-hover hover:text-orange-400 transition-colors">Marketing</a>
                    <a href="#" className="link-hover hover:text-orange-400 transition-colors">Advertisement</a>
                </div>

                {/* Contact */}
                <div className="flex flex-col gap-2">
                    <h6 className="text-lg font-semibold">CONTACT US</h6>
                    <a href="#" className="link-hover hover:text-orange-400 transition-colors">Help & Support</a>
                    <a href="#" className="link-hover hover:text-orange-400 transition-colors">Partner with us</a>
                    <a href="#" className="link-hover hover:text-orange-400 transition-colors">Ride with us</a>
                </div>

                {/* Social Links */}
                <div className="flex flex-col gap-4">
                    <h6 className="text-lg font-semibold">FOLLOW US</h6>
                    <div className="flex gap-4 text-2xl text-gray-400">
                        <a href="#" className="hover:text-blue-400 transition-colors"><FaTwitter /></a>
                        <a href="#" className="hover:text-pink-500 transition-colors"><FaInstagramSquare /></a>
                        <a href="#" className="hover:text-red-600 transition-colors"><IoLogoYoutube /></a>
                        <a href="#" className="hover:text-blue-700 transition-colors"><FaLinkedinIn /></a>
                        <a href="#" className="hover:text-blue-500 transition-colors"><FaTelegram /></a>
                    </div>
                </div>

                {/* App Download Buttons */}
                <div className="flex flex-col gap-3">
                    <h6 className="text-lg font-semibold">DOWNLOAD OUR APP</h6>
                    <button className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 transition-colors text-white py-2 px-3 rounded-lg">
                        <FaApple className="text-3xl" />
                        <div className="text-left">
                            <p className="text-xs">Download on the</p>
                            <p className="text-sm font-semibold">App Store</p>
                        </div>
                    </button>
                    <button className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 transition-colors text-white py-2 px-3 rounded-lg">
                        <FaGooglePlay className="text-3xl" />
                        <div className="text-left">
                            <p className="text-xs">GET IT ON</p>
                            <p className="text-sm font-semibold">Google Play</p>
                        </div>
                    </button>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="mt-10 text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
                Made with ❤️ by Bundl Technologies
            </div>
        </footer>
    );
};

export default Footer;
