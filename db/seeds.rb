# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

puts "Seeding..."

# Create Doctors
d1 = Doctor.create!(name: "Dr. Gregory House", speciality: "Diagnostic Medicine")
d2 = Doctor.create!(name: "Dr. James Wilson", speciality: "Oncology")
d3 = Doctor.create!(name: "Dr. Lisa Cuddy", speciality: "Endocrinology")

# Create Patients
p1 = Patient.create!(name: "John Doe", phone: "555-1234", birthdate: "1980-01-01")
p2 = Patient.create!(name: "Jane Smith", phone: "555-5678", birthdate: "1990-05-15")
p3 = Patient.create!(name: "Bob Johnson", phone: "555-9012", birthdate: "1975-11-20")

# Create Appointments
Appointment.create!(patient: p1, doctor: d1, date: DateTime.now + 1.day, reason: "Leg pain")
Appointment.create!(patient: p2, doctor: d2, date: DateTime.now + 2.days, reason: "Routine checkup")
Appointment.create!(patient: p3, doctor: d3, date: DateTime.now + 3.days, reason: "Headache")
Appointment.create!(patient: p1, doctor: d2, date: DateTime.now + 4.days, reason: "Follow up")

puts "Seeding done!"
