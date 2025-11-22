'use client';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { fetchDoctorSchedule, fetchDoctors } from '@/lib/api'; // fetchDoctors to get doctor name if needed, or separate endpoint
import DoctorCalendar from '@/components/DoctorCalendar';

export default function DoctorSchedulePage() {
    const params = useParams();
    const { id } = params;
    const [appointments, setAppointments] = useState([]);
    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        const loadData = async () => {
            try {
                const scheduleData = await fetchDoctorSchedule(id);
                setAppointments(scheduleData);

                // Ideally we fetch doctor details separately or from the schedule response if included
                // For now, let's just fetch all doctors and find this one to display name, 
                // or assume scheduleData might have doctor info if we included it?
                // The controller implementation for schedule: `render json: appointments, include: :patient`
                // It doesn't include doctor details in the root object, but appointments have doctor_id.
                // I'll fetch doctors list to get the name, or just display "Doctor Schedule".
                // Let's fetch doctors list for simplicity.
                const doctorsData = await fetchDoctors();
                const currentDoctor = doctorsData.find(d => d.id.toString() === id);
                setDoctor(currentDoctor);

            } catch (error) {
                console.error("Failed to fetch schedule", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [id]);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div className="md:flex md:items-center md:justify-between mb-6">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                        {doctor ? `${doctor.name}'s Schedule` : 'Doctor Schedule'}
                    </h2>
                    {doctor && (
                        <p className="mt-1 text-sm text-gray-500">{doctor.speciality}</p>
                    )}
                </div>
            </div>
            <DoctorCalendar appointments={appointments} />
        </div>
    );
}
