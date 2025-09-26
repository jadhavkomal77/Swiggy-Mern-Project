
// import React, { useEffect } from 'react';
// import { useFormik } from 'formik';
// import * as Yup from 'yup';
// import { toast } from 'react-toastify'
// import { Link, useNavigate } from 'react-router-dom';
// import { useAdminLoginMutation } from '../redux/apis/adminApi';
// import { useSelector } from 'react-redux';

// const Login = () => {
//   const [AdminLogin, { isSuccess, isError, error, isLoading }] = useAdminLoginMutation()
//   const navigate = useNavigate();
//   const { user } = useSelector(state => state.auth)
//   const formik = useFormik({
//     initialValues: {
//       email: '',
//       password: '',
//     },
//     validationSchema: Yup.object({
//       email: Yup.string()
//         .email('Invalid email address')
//         .required('Required'),
//       password: Yup.string()
//         .required('Required'),
//     }),
//     onSubmit: (values) => {
//       AdminLogin(values)
//       console.log(values);

//     },
//   });
//   useEffect(() => {
//     if (isSuccess) {
//       console.log(user.role);

//       if (user.role === "hotel") {
//         navigate("/hoteldashboard")
//       } else if (user.role === "admin") {
//         navigate("/admin")
//       } else {
//         // navigate("/")
//       }
//     }

//   }, [isSuccess])
//   useEffect(() => {
//     if (isSuccess) {
//       toast.success("Login Success", { theme: "dark", position: "top-center" })
//       navigate('/');
//     }
//   }, [isSuccess])
//   return (
//     <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
//       <div className="sm:mx-auto sm:w-full sm:max-w-sm">
//         <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
//           Login Your Account
//         </h2>
//       </div>

//       <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
//         <form className="space-y-6" onSubmit={formik.handleSubmit}>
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
//                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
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
//                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//               />
//               {formik.touched.password && formik.errors.password ? (
//                 <div className="text-red-500 text-sm mt-1">{formik.errors.password}</div>
//               ) : null}
//             </div>
//           </div>

//           <button type='submit' className="btn btn-orange-600">Login</button>

//         </form>

//         <p className="mt-4 text-center text-sm text-gray-500">
//           Don't have an account?{' '}
//           <Link to="/register" className="font-semibold leading-6 text-orange-600 hover:text-orange-500">
//             Register now
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { useAdminLoginMutation } from '../redux/apis/adminApi';
import { useSelector } from 'react-redux';

const Login = () => {
  const [AdminLogin, { isSuccess, isError, error, isLoading }] = useAdminLoginMutation();
  const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address').required('Required'),
      password: Yup.string().required('Required'),
    }),
    onSubmit: (values) => {
      AdminLogin(values);
    },
  });

  useEffect(() => {
    if (isSuccess) {
      toast.success("Login Success", { theme: "dark", position: "top-center" });

      if (user?.role === "hotel") navigate("/hoteldashboard");
      else if (user?.role === "admin") navigate("/admin");
      else navigate("/");
    }
    if (isError) {
      toast.error(error?.data?.message || "Login Failed", { theme: "dark", position: "top-center" });
    }
  }, [isSuccess, isError]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-center text-3xl font-bold text-gray-900 mb-6">
          Welcome Back
        </h2>
        <form className="space-y-6" onSubmit={formik.handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 shadow-sm placeholder-gray-400 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 sm:text-sm"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 shadow-sm placeholder-gray-400 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 sm:text-sm"
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg transition-all transform hover:scale-105"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-orange-500 font-medium hover:text-orange-600">
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
