class AppointmentsController < ApplicationController
  def index
    appointments = Appointment.all.order(date: :desc)
    render json: appointments, include: [:patient, :doctor]
  end

  def create
    appointment = Appointment.new(appointment_params)
    if appointment.save
      render json: appointment, status: :created
    else
      render json: appointment.errors, status: :unprocessable_entity
    end
  end

  def available
    # Simplified logic: Assume slots are 9-5, every hour.
    # Check if a doctor is provided, else list for all?
    # Requirement says "GET /appointments/available".
    # Let's assume it returns available slots for a specific doctor or generally.
    # I'll implement a simple version: List slots for a doctor on a date.
    # If no params, just return a message or empty.
    # But let's make it useful.
    # Let's assume params: doctor_id, date.
    
    if params[:doctor_id] && params[:date]
      doctor = Doctor.find(params[:doctor_id])
      date = Date.parse(params[:date])
      
      # Generate slots 9am to 5pm
      slots = (9..16).map { |h| date.to_time.change(hour: h) }
      
      # Filter out taken slots
      taken_slots = doctor.appointments.where(date: date.beginning_of_day..date.end_of_day).pluck(:date)
      # Convert taken_slots to comparable times (ignoring seconds if needed)
      taken_times = taken_slots.map { |t| t.change(sec: 0) }
      
      available = slots.reject { |s| taken_times.include?(s.change(sec: 0)) }
      
      render json: available
    else
      render json: { error: "Please provide doctor_id and date" }, status: :bad_request
    end
  end

  private

  def appointment_params
    params.require(:appointment).permit(:patient_id, :doctor_id, :date, :reason)
  end
end
