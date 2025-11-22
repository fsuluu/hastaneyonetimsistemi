# Sequence Diagram: Create Appointment

```mermaid
sequenceDiagram
    actor Admin
    participant Frontend as Next.js Frontend
    participant API as Rails API
    participant DB as Database

    Admin->>Frontend: Fills Appointment Form
    Admin->>Frontend: Clicks "Create Appointment"
    Frontend->>API: POST /appointments (JSON)
    activate API
    API->>API: Validate Parameters
    API->>DB: Appointment.new(params)
    activate DB
    DB->>DB: Save Record
    DB-->>API: Success/Failure
    deactivate DB
    
    alt Success
        API-->>Frontend: 201 Created (JSON)
        Frontend->>Admin: Redirect to List / Show Success
    else Failure
        API-->>Frontend: 422 Unprocessable Entity (Errors)
        Frontend->>Admin: Show Error Message
    end
    deactivate API
```
