# Use Case Diagram

```mermaid
useCaseDiagram
    actor Admin as "Admin User"

    package "Hospital Management System" {
        usecase "Manage Patients" as UC1
        usecase "Manage Doctors" as UC2
        usecase "Manage Appointments" as UC3
        usecase "View Doctor Schedule" as UC4
        usecase "Create Appointment" as UC5
        usecase "Check Availability" as UC6
    }

    Admin --> UC1
    Admin --> UC2
    Admin --> UC3
    
    UC3 ..> UC5 : include
    UC3 ..> UC6 : include
    UC2 ..> UC4 : include
```
