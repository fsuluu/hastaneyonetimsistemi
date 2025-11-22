'use client';
import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { fetchAppointments } from '@/lib/api';
import AppointmentTable from '@/components/AppointmentTable';

function AppointmentsContent() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const searchParams = useSearchParams();
    const success = searchParams.get('success');

    useEffect(() => {
        const loadAppointments = async () => {
            try {
                const data = await fetchAppointments();
                setAppointments(data);
            } catch (error) {
                console.error("Failed to fetch appointments", error);
            } finally {
                setLoading(false);
            }
        };
        loadAppointments();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div className="md:flex md:items-center md:justify-between mb-6">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                        Appointments
                    </h2>
                    {success && (
                        <div className="mt-2 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
                            <strong className="font-bold">Success!</strong>
                            <span className="block sm:inline"> Appointment created successfully.</span>
                        </div>
                    )}
                </div>
            </div>
            <AppointmentTable appointments={appointments} />
        </div>
    );
}

export default function AppointmentsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <AppointmentsContent />
        </Suspense>
    );
}
