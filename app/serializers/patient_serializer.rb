class PatientSerializer < ActiveModel::Serializer
  attributes :id, :name, :phone, :birthdate
end
