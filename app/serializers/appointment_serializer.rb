class AppointmentSerializer < ActiveModel::Serializer
  attributes :id, :patient, :doctor, :date, :reason
end
