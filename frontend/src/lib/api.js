import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000', // Rails API URL
    headers: {
        'Content-Type': 'application/json',
    },
});

export const fetchAppointments = async () => {
    // Assuming there is an index endpoint, but user only asked for create and available.
    // Wait, user asked for "POST /appointments" and "GET /appointments/available".
    // But also asked for "/appointments : randevu listesi".
    // So I probably need to add index to Rails or just use what I have?
    // The prompt said "Endpointler: POST ..., GET available, GET doctor schedule".
    // But then "Sayfalar: /appointments : randevu listesi".
    // I should probably add index to Rails if it's missing, or maybe I missed it.
    // Let's check the Rails controller.
    // I'll implement the fetch function assuming I might need to add it or it exists.
    // Actually, I should check if I implemented index. I didn't.
    // I will add index to Rails controller later or now.
    // For now, I'll define the function.
    const response = await api.get('/appointments');
    return response.data;
};

export const createAppointment = async (data) => {
    const response = await api.post('/appointments', { appointment: data });
    return response.data;
};

export const fetchAvailableSlots = async (doctorId, date) => {
    const response = await api.get('/appointments/available', {
        params: { doctor_id: doctorId, date },
    });
    return response.data;
};

export const fetchDoctors = async () => {
    // Similarly, need a list of doctors for the dropdown and /doctors page.
    // I didn't implement index for doctors either.
    const response = await api.get('/doctors');
    return response.data;
};

export const fetchDoctorSchedule = async (id) => {
    const response = await api.get(`/doctors/${id}/schedule`);
    return response.data;
};

export default api;
