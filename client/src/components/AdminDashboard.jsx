import React from 'react'
import { useGetAllAdminOrdersQuery } from '../redux/apis/adminApi'

const AdminDashboard = () => {
    const { data, isLoading, isError, error } = useGetAllAdminOrdersQuery()

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold text-center mb-6">Admin Dashboard - Orders</h1>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="py-2 px-4 border-b border-gray-200">Name</th>
                            <th className="py-2 px-4 border-b border-gray-200">Desc</th>
                            <th className="py-2 px-4 border-b border-gray-200">Price</th>
                            <th className="py-2 px-4 border-b border-gray-200">status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data && data.map(item => (
                                <tr className='text-center' key={item._id}>
                                    <td className="py-2 px-4 border-b border-gray-200">{item.products.map(item => <p>{item.name}</p>)}</td>
                                    <td className="py-2 px-4 border-b border-gray-200">{item.products.map(item => <p>{item.location}</p>)}</td>
                                    <td className="py-2 px-4 border-b border-gray-200">{item.products.map(item => <p>{item.price}</p>)}</td>

                                    <td className="py-2 px-4 border-b border-gray-200">{item.status}</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default AdminDashboard

