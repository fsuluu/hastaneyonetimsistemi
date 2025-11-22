# Class Diagram

```mermaid
classDiagram
    class Patient {
        +Integer id
        +String name
        +String phone
        +Date birthdate
        +created_at: DateTime
        +updated_at: DateTime
    }

    class Doctor {
        +Integer id
        +String name
        +String speciality
        +created_at: DateTime
        +updated_at: DateTime
        +schedule()
    }

    class Appointment {
        +Integer id
        +Integer patient_id
        +Integer doctor_id
        +DateTime date
        +Text reason
        +created_at: DateTime
        +updated_at: DateTime
        +create()
        +available()
    }

    Patient "1" -- "*" Appointment : has
    Doctor "1" -- "*" Appointment : has
```
