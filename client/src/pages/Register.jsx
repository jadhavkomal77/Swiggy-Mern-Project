// import React, { useState, useEffect } from 'react';
// import { useFormik } from 'formik';
// import * as Yup from 'yup';
// import { toast } from 'react-toastify'
// import { Link, useNavigate } from 'react-router-dom';
// import { useAdminRegisterMutation } from '../redux/apis/adminApi';



// const Register = () => {

//   const navigate = useNavigate();
//   const [capsLockOn, setCapsLockOn] = useState(false);

//   const [AdminRegister, { isSuccess, isLoading, isError, error }] = useAdminRegisterMutation()
//   const formik = useFormik({
//     initialValues: {
//       name: '',
//       email: '',
//       password: '',
//     },
//     validationSchema: Yup.object({
//       name: Yup.string().max(20, 'Must be 20 characters or less').required('Name Required'),
//       email: Yup.string().email('Invalid email address').required('Email Required'),
//       password: Yup.string().min(4, 'Password must be at least 4 characters').required('password Required'),
//     }),
//     onSubmit: (values) => {
//       AdminRegister(values)
//       console.log(values);


//     },
//   });
//   useEffect(() => {
//     if (isSuccess) {
//       toast.success("Register Success", { theme: "dark", position: "top-center" })
//       navigate('/login');
//     }
//   }, [isSuccess])

//   return (
//     <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
//       <div className="sm:mx-auto sm:w-full sm:max-w-sm">
//         <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
//           Register your account
//         </h2>
//       </div>

//       <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
//         <form className="space-y-6" onSubmit={formik.handleSubmit}>
//           <div>
//             <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">
//               Name
//             </label>
//             <div className="mt-2">
//               <input
//                 id="name"
//                 name="name"
//                 type="text"
//                 autoComplete="name"
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 value={formik.values.name}
//                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm sm:leading-6"
//               />
//               {formik.touched.name && formik.errors.name ? (
//                 <div className="text-red-500 text-sm mt-1">{formik.errors.name}</div>
//               ) : null}
//             </div>
//           </div>

//           <div>
//             <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
//               Email address
//             </label>
//             <div className="mt-2">
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 autoComplete="email"
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 value={formik.values.email}
//                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm sm:leading-6"
//               />
//               {formik.touched.email && formik.errors.email ? (
//                 <div className="text-red-500 text-sm mt-1">{formik.errors.email}</div>
//               ) : null}
//             </div>
//           </div>

//           <div>
//             <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
//               Password
//             </label>
//             <div className="mt-2">
//               <input
//                 id="password"
//                 name="password"
//                 type="password"
//                 autoComplete="current-password"
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 value={formik.values.password}
//                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm sm:leading-6"
//               />
//               {formik.touched.password && formik.errors.password ? (
//                 <div className="text-red-500 text-sm mt-1">{formik.errors.password}</div>
//               ) : null}
//               {capsLockOn && (
//                 <div className="text-red-500 text-sm mt-1">Caps Lock is on</div>
//               )}
//             </div>
//           </div>

//           <div>
//             <button
//               type="submit"
//               className="flex w-full justify-center rounded-md bg-orange-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
//             >
//               Register
//             </button>
//           </div>
//         </form>

//         <p className="mt-10 text-center text-sm text-gray-500">
//           Already have an account?{' '}
//           <Link to="/login" className="font-semibold leading-6 text-orange-600 hover:text-orange-500">
//             Login
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Register;


import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { useAdminRegisterMutation } from '../redux/apis/adminApi';

const Register = () => {
  const navigate = useNavigate();
  const [capsLockOn, setCapsLockOn] = useState(false);

  const [AdminRegister, { isSuccess, isLoading, isError, error }] = useAdminRegisterMutation();

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validationSchema: Yup.object({
      name: Yup.string().max(20, 'Must be 20 characters or less').required('Name Required'),
      email: Yup.string().email('Invalid email address').required('Email Required'),
      password: Yup.string().min(4, 'Password must be at least 4 characters').required('Password Required'),
    }),
    onSubmit: (values) => {
      AdminRegister(values);
    },
  });

  useEffect(() => {
    if (isSuccess) {
      toast.success("Register Success", { theme: "dark", position: "top-center" });
      navigate('/login');
    }
    if (isError) {
      toast.error(error?.data?.message || "Registration Failed", { theme: "dark", position: "top-center" });
    }
  }, [isSuccess, isError]);

  // Detect Caps Lock
  const handleKeyPress = (event) => {
    const capsLockIsActive = event.getModifierState && event.getModifierState('CapsLock');
    setCapsLockOn(capsLockIsActive);
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-center text-3xl font-bold text-gray-900 mb-6">
          Create Your Account
        </h2>
        <form className="space-y-6" onSubmit={formik.handleSubmit}>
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
              className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 sm:text-sm"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 sm:text-sm"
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
              className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 sm:text-sm"
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.password}</p>
            )}
            {capsLockOn && (
              <p className="text-red-500 text-sm mt-1">⚠️ Caps Lock is on</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg transition-all transform hover:scale-105"
          >
            {isLoading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-orange-500 font-medium hover:text-orange-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

