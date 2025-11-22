'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchDoctors } from '@/lib/api';
import { User, Stethoscope } from 'lucide-react';

export default function DoctorsPage() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDoctors = async () => {
            try {
                const data = await fetchDoctors();
                setDoctors(data);
            } catch (error) {
                console.error("Failed to fetch doctors", error);
            } finally {
                setLoading(false);
            }
        };
        loadDoctors();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate mb-6">
                Doctors
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {doctors.map((doctor) => (
                    <Link href={`/doctors/${doctor.id}`} key={doctor.id} className="block hover:no-underline">
                        <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-200">
                            <div className="px-4 py-5 sm:p-6 flex items-center">
                                <div className="flex-shrink-0 bg-indigo-500 rounded-md p-3">
                                    <Stethoscope className="h-6 w-6 text-white" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dt className="text-sm font-medium text-gray-500 truncate">
                                        {doctor.speciality}
                                    </dt>
                                    <dd className="flex items-baseline">
                                        <div className="text-lg font-semibold text-gray-900">
                                            {doctor.name}
                                        </div>
                                    </dd>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-4 py-4 sm:px-6">
                                <div className="text-sm">
                                    <span className="font-medium text-indigo-600 hover:text-indigo-500">
                                        View Schedule
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
