# TripSync – Collaborative Trip Planner

TripSync is a full-stack travel planning application that helps groups organize trips, invite members, manage itineraries, share expenses, calculate settlements, and manage travel documents in one place.

## Features

- User registration and login with JWT authentication
- Role-based access control and user administration
- Trip creation, updates, and member management
- Email-based trip invitations
- Day-wise itinerary and activity management
- Shared expense tracking and expense splitting
- Member balance calculation and settlements
- Travel document upload and management
- Trip notifications
- Request validation and centralized exception handling

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Backend | Java, Spring Boot, Spring MVC, Spring Data JPA |
| Security | Spring Security, JWT |
| Database | PostgreSQL, Hibernate, Flyway |
| Frontend | React, JavaScript, CSS, Vite |
| Email | Resend |
| Build tools | Maven, npm |
| API testing | Postman |
| Version control | Git, GitHub |

## Project Structure

```text
TripSync/
├── TripSync/
│   └── tripsync/
│       ├── src/main/java/com/tripsync/
│       │   ├── auth/
│       │   ├── common/
│       │   ├── config/
│       │   ├── document/
│       │   ├── expense/
│       │   ├── invitation/
│       │   ├── itinerary/
│       │   ├── notification/
│       │   ├── settlement/
│       │   ├── trip/
│       │   └── user/
│       ├── src/main/resources/
│       └── pom.xml
├── tripsync-frontend/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Application Architecture

The backend follows a feature-based layered architecture that separates HTTP request handling, business logic, persistence, and data transfer objects.

```mermaid
flowchart TD
    A[React Frontend] --> B[Spring Security / JWT]
    B --> C[REST Controllers]
    C --> D[Service Layer]
    D --> E[JPA Repositories]
    E --> F[(PostgreSQL)]
    D --> G[Email Service]
    D --> H[Document Storage]
```

## Getting Started

### Prerequisites

- JDK compatible with the backend `pom.xml`
- PostgreSQL
- Node.js and npm
- Git
- Postman (optional, for API testing)

### 1. Clone the repository

```bash
git clone https://github.com/YaxhDev/TripSync.git
cd TripSync
```

### 2. Configure the backend

Create a PostgreSQL database named `TripSync`. Open `TripSync/tripsync` and review `src/main/resources/application.properties` and the sample `.env` configuration. Set your local database credentials, JWT secret, and email service configuration as required by the application. Ensure environment variables are loaded by your IDE or shell before starting the backend.

Never commit real passwords, API keys, or JWT signing secrets. The repository configuration is intended to contain dummy credentials only.

### 3. Start the backend

From the repository root, on Windows:

```cmd
cd TripSync\tripsync
mvnw.cmd spring-boot:run
```

On macOS or Linux, use `./mvnw spring-boot:run` instead.

Default backend address: `http://localhost:8080`

### 4. Start the frontend

Open a separate terminal at the repository root:

```bash
cd tripsync-frontend
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`). Check the frontend API configuration in `src/api.js` if the backend address differs.

## API Modules

| Module | Purpose |
| --- | --- |
| Authentication | Registration and login |
| Users and Admin | Profile and account management |
| Trips | Trip creation and member management |
| Invitations | Invite members and respond to invitations |
| Itineraries | Plan daily activities |
| Expenses | Record and split shared expenses |
| Settlements | Manage balances and repayments |
| Documents | Manage trip-related files |
| Notifications | View trip-related updates |

## API Testing

Postman was used for manual API testing across the application's modules. Protected endpoints require a valid JWT bearer token:

```http
Authorization: Bearer <your-token>
```

Manual testing is not a guarantee of complete automated test coverage.

## Future Enhancements

- Cloud deployment
- Cloud-based document storage
- Payment gateway integration
- Expanded automated integration tests
- OpenAPI/Swagger documentation

## Project Status

Source code is available on GitHub. The application is intended to run locally; a hosted deployment is not currently documented.

## Author

[YaxhDev](https://github.com/YaxhDev)
