// import React, { useState, useEffect } from 'react';
// import { useFormik } from 'formik';
// import * as Yup from 'yup';
// import { toast } from 'react-toastify'
// import { Link, useNavigate } from 'react-router-dom';
// import { useHotelRegisterMutation } from '../redux/apis/hotelDashApi';

// const HotelRegister = () => {

//     const navigate = useNavigate();
//     const [show, setShow] = useState(false);

//     const [HotelRegister, { isSuccess, isLoading, isError, error }] = useHotelRegisterMutation()
//     const formik = useFormik({
//         initialValues: {
//             name: '',
//             email: '',
//             password: '',
//             location: '',
//             hero: '',

//         },
//         validationSchema: Yup.object({
//             name: Yup.string().max(20, 'Must be 20 characters or less').required('Name Required'),
//             email: Yup.string().email('Invalid email address').required('Email Required'),
//             password: Yup.string().min(4, 'Password must be at least 4 characters').required('password Required'),
//             location: Yup.string().required('location Required'),
//             hero: Yup.mixed().required('hero Required'),

//         }),
//         onSubmit: (values) => {
//             const fd = new FormData();
//             fd.append("name", values.name);
//             fd.append("email", values.email);
//             fd.append("password", values.password);
//             fd.append("hero", values.hero);
//             fd.append("location", values.location);

//             HotelRegister(fd)
//         },

//     })

//     useEffect(() => {
//         if (isSuccess) {
//             toast.success("Hotel Register Success", { theme: "dark", position: "top-left" })
//             navigate("/hotellogin")
//         }
//     }, [isSuccess])

//     return (
//         <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
//             <div className="sm:mx-auto sm:w-full sm:max-w-sm">
//                 <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
//                     Register your account Hotels
//                 </h2>
//             </div>

//             <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
//                 <form className="space-y-6" onSubmit={formik.handleSubmit}>
//                     <div>
//                         <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">
//                             Name
//                         </label>
//                         <div className="mt-2">
//                             <input
//                                 id="name"
//                                 name="name"
//                                 type="text"
//                                 autoComplete="name"
//                                 onChange={formik.handleChange}
//                                 onBlur={formik.handleBlur}
//                                 value={formik.values.name}
//                                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                             />
//                             {formik.touched.name && formik.errors.name ? (
//                                 <div className="text-red-500 text-sm mt-1">{formik.errors.name}</div>
//                             ) : null}
//                         </div>
//                     </div>

//                     <div>
//                         <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
//                             Email address
//                         </label>
//                         <div className="mt-2">
//                             <input
//                                 id="email"
//                                 name="email"
//                                 type="email"
//                                 autoComplete="email"
//                                 onChange={formik.handleChange}
//                                 onBlur={formik.handleBlur}
//                                 value={formik.values.email}
//                                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                             />
//                             {formik.touched.email && formik.errors.email ? (
//                                 <div className="text-red-500 text-sm mt-1">{formik.errors.email}</div>
//                             ) : null}
//                         </div>
//                     </div>

//                     <div>
//                         <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
//                             Password
//                         </label>
//                         <div className="mt-2">
//                             <input
//                                 id="password"
//                                 name="password"
//                                 type="password"
//                                 autoComplete="current-password"
//                                 onChange={formik.handleChange}
//                                 onBlur={formik.handleBlur}
//                                 value={formik.values.password}
//                                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                             />
//                             {formik.touched.password && formik.errors.password ? (
//                                 <div className="text-red-500 text-sm mt-1">{formik.errors.password}</div>
//                             ) : null}
//                             {show && (
//                                 <div className="text-red-500 text-sm mt-1">Caps Lock is on</div>
//                             )}
//                         </div>
//                     </div>
//                     <div>
//                         <label htmlFor="location" className="block text-sm font-medium leading-6 text-gray-900">
//                             location
//                         </label>
//                         <div className="mt-2">
//                             <input
//                                 id="location"
//                                 name="location"
//                                 type="text"
//                                 autoComplete="current-location"
//                                 onChange={formik.handleChange}
//                                 onBlur={formik.handleBlur}
//                                 value={formik.values.location}
//                                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                             />
//                             {formik.touched.location && formik.errors.location ? (
//                                 <div className="text-red-500 text-sm mt-1">{formik.errors.location}</div>
//                             ) : null}
//                             {show && (
//                                 <div className="text-red-500 text-sm mt-1">Caps Lock is on</div>
//                             )}
//                         </div>
//                     </div>
//                     <div>
//                         <label htmlFor="hero" className="block text-sm font-medium leading-6 text-gray-900">
//                             hero
//                         </label>
//                         <div className="mt-2">
//                             <input
//                                 id="hero"
//                                 name="hero"
//                                 type="file"
//                                 autoComplete="current-hero"
//                                 onChange={(event) => formik.setFieldValue("hero", event.currentTarget.files[0])}
//                                 onBlur={formik.handleBlur}
//                                 // value={formik.values.hero}
//                                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                             />
//                             {formik.touched.hero && formik.errors.hero ? (
//                                 <div className="text-red-500 text-sm mt-1">{formik.errors.location}</div>
//                             ) : null}
//                             {show && (
//                                 <div className="text-red-500 text-sm mt-1">Caps Lock is on</div>
//                             )}
//                         </div>
//                     </div>

//                     <div>
//                         <button
//                             type="submit"
//                             className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
//                         >
//                             Register
//                         </button>
//                     </div>
//                 </form>

//                 <p className="mt-10 text-center text-sm text-gray-500">
//                     Already have an account?{' '}
//                     <Link to="/hotellogin" className="font-semibold leading-6 text-indigo-600 hover:text-indigo-500">
//                         Login
//                     </Link>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default HotelRegister;


// const handleKeyPress = (event) => {
//   const capsLockIsActive = event.getModifierState && event.getModifierState('CapsLock');
//   setShow(capsLockIsActive);
// };

// useEffect(() => {
//   window.addEventListener('keydown', handleKeyPress);
//   return () => {
//     window.removeEventListener('keydown', handleKeyPress);
//   };
// }, []);


import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { useHotelRegisterMutation } from '../redux/apis/hotelDashApi';

const HotelRegister = () => {
    const navigate = useNavigate();
    const [capsLockOn, setCapsLockOn] = useState(false);

    const [hotelRegister, { isSuccess, isLoading, isError, error }] = useHotelRegisterMutation();

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            location: '',
            hero: null,
        },
        validationSchema: Yup.object({
            name: Yup.string().max(20, 'Must be 20 characters or less').required('Name Required'),
            email: Yup.string().email('Invalid email address').required('Email Required'),
            password: Yup.string().min(4, 'Password must be at least 4 characters').required('Password Required'),
            location: Yup.string().required('Location Required'),
            hero: Yup.mixed().required('Hero Image Required'),
        }),
        onSubmit: (values) => {
            const fd = new FormData();
            fd.append("name", values.name);
            fd.append("email", values.email);
            fd.append("password", values.password);
            fd.append("location", values.location);
            fd.append("hero", values.hero);

            hotelRegister(fd);
        },
    });

    useEffect(() => {
        if (isSuccess) {
            toast.success("Hotel Registered Successfully!", { theme: "dark", position: "top-left" });
            navigate("/hotellogin");
        }
        if (isError && error?.data?.message) {
            toast.error(error.data.message, { theme: "dark", position: "top-left" });
        }
    }, [isSuccess, isError]);

    const handleKeyPress = (event) => {
        const caps = event.getModifierState && event.getModifierState('CapsLock');
        setCapsLockOn(caps);
    };

    useEffect(() => {
        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, []);

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
                <h2 className="text-center text-3xl font-bold text-gray-900 mb-6">
                    Register Your Hotel
                </h2>
                <form className="space-y-5" onSubmit={formik.handleSubmit}>
                    {/* Name */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.name}
                            className="mt-1 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-orange-500 sm:text-sm"
                        />
                        {formik.touched.name && formik.errors.name && (
                            <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.email}
                            className="mt-1 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-orange-500 sm:text-sm"
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.password}
                            className="mt-1 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-orange-500 sm:text-sm"
                        />
                        {formik.touched.password && formik.errors.password && (
                            <p className="text-red-500 text-sm mt-1">{formik.errors.password}</p>
                        )}
                        {capsLockOn && (
                            <p className="text-red-500 text-sm mt-1">Caps Lock is ON</p>
                        )}
                    </div>

                    {/* Location */}
                    <div>
                        <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
                        <input
                            id="location"
                            name="location"
                            type="text"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.location}
                            className="mt-1 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-orange-500 sm:text-sm"
                        />
                        {formik.touched.location && formik.errors.location && (
                            <p className="text-red-500 text-sm mt-1">{formik.errors.location}</p>
                        )}
                    </div>

                    {/* Hero Image */}
                    <div>
                        <label htmlFor="hero" className="block text-sm font-medium text-gray-700">Hero Image</label>
                        <input
                            id="hero"
                            name="hero"
                            type="file"
                            onChange={(e) => formik.setFieldValue("hero", e.currentTarget.files[0])}
                            onBlur={formik.handleBlur}
                            className="mt-1 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-orange-500 sm:text-sm"
                        />
                        {formik.touched.hero && formik.errors.hero && (
                            <p className="text-red-500 text-sm mt-1">{formik.errors.hero}</p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-2 px-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-full shadow-lg transition transform hover:scale-105"
                    >
                        {isLoading ? "Registering..." : "Register"}
                    </button>
                </form>

                <p className="mt-5 text-center text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link to="/hotellogin" className="text-orange-600 font-semibold hover:text-orange-500">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default HotelRegister;
