# Hospital Appointment Management System

This is a Rails 8 API-only application for managing hospital appointments.

## Models

- **Patient**: `name`, `phone`, `birthdate`
- **Doctor**: `name`, `speciality`
- **Appointment**: `patient_id`, `doctor_id`, `date`, `reason`

## API Endpoints

### Appointments

- `POST /appointments`: Create a new appointment.
  - Params: `appointment: { patient_id, doctor_id, date, reason }`
- `GET /appointments/available`: List available slots.
  - Params: `doctor_id`, `date`

### Doctors

- `GET /doctors/:id/schedule`: Get appointments for a specific doctor.

## Setup

1.  Install dependencies:
    ```bash
    bundle install
    ```
2.  Setup database:
    ```bash
    rails db:migrate
    rails db:seed
    ```
3.  Run server:
    ```bash
    rails s
    ```

## Testing

Run tests with RSpec:

```bash
bundle exec rspec
```
