class DoctorsController < ApplicationController
  def index
    doctors = Doctor.all
    render json: doctors
  end

  def schedule
    doctor = Doctor.find(params[:id])
    appointments = doctor.appointments.where('date >= ?', DateTime.now).order(date: :asc)
    render json: appointments, include: :patient
  end
end
