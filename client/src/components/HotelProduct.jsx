

import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useAddProductMutation } from '../redux/apis/productApi';
import { useSelector } from 'react-redux';
import { useGethotelsQuery } from '../redux/apis/hotelDashApi';

const HotelProduct = () => {
    const [addProduct] = useAddProductMutation();
    const { data, isLoading, error } = useGethotelsQuery()
    const { user } = useSelector(state => state.auth)
    const navigate = useNavigate();
    // console.log(data._id);
    // console.log(data);

    const formik = useFormik({
        initialValues: {
            name: '',
            desc: '',
            price: '',
            hero: null,
            location: '',
            // hotel: data._id,
        },
        validationSchema: Yup.object({
            name: Yup.string().required('Name is required'),
            desc: Yup.string().required('Description is required'),
            price: Yup.number().required('Price is required').positive('Price must be positive').integer('Price must be an integer'),
            hero: Yup.mixed().required('Image is required'),
            location: Yup.string().required('Location is required'),
        }),
        onSubmit: (values) => {
            const fd = new FormData();
            fd.append("name", values.name);
            fd.append("desc", values.desc);
            fd.append("price", values.price);
            fd.append("hero", values.hero);
            fd.append("location", values.location);

            addProduct(fd);

        },
    });

    return (
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <h2 className="mt-5 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
                    Hotel Product Panel
                </h2>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                <form className="space-y-6" onSubmit={formik.handleSubmit}>
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">
                            Name
                        </label>
                        <div className="mt-2">
                            <input
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.name}
                                className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            />
                            {formik.touched.name && formik.errors.name ? (
                                <div className="text-red-500 text-sm mt-1">{formik.errors.name}</div>
                            ) : null}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="desc" className="block text-sm font-medium leading-6 text-gray-900">
                            Description
                        </label>
                        <div className="mt-2">
                            <input
                                id="desc"
                                name="desc"
                                type="text"
                                autoComplete="desc"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.desc}
                                className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            />
                            {formik.touched.desc && formik.errors.desc ? (
                                <div className="text-red-500 text-sm mt-1">{formik.errors.desc}</div>
                            ) : null}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="price" className="block text-sm font-medium leading-6 text-gray-900">
                            Price
                        </label>
                        <div className="mt-2">
                            <input
                                id="price"
                                name="price"
                                type="number"
                                autoComplete="price"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.price}
                                className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            />
                            {formik.touched.price && formik.errors.price ? (
                                <div className="text-red-500 text-sm mt-1">{formik.errors.price}</div>
                            ) : null}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="hero" className="block text-sm font-medium leading-6 text-gray-900">
                            Image
                        </label>
                        <div className="mt-2">
                            <input
                                id="hero"
                                name="hero"
                                type="file"
                                onChange={(event) => formik.setFieldValue("hero", event.currentTarget.files[0])}
                                onBlur={formik.handleBlur}
                                className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            />
                            {formik.touched.hero && formik.errors.hero ? (
                                <div className="text-red-500 text-sm mt-1">{formik.errors.hero}</div>
                            ) : null}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="location" className="block text-sm font-medium leading-6 text-gray-900">
                            Location
                        </label>
                        <div className="mt-2">
                            <input
                                id="location"
                                name="location"
                                type="text"
                                autoComplete="location"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.location}
                                className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            />
                            {formik.touched.location && formik.errors.location ? (
                                <div className="text-red-500 text-sm mt-1">{formik.errors.location}</div>
                            ) : null}
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                            disabled={formik.isSubmitting}
                        >
                            Add Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default HotelProduct;








