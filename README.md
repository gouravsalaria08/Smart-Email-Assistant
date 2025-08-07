# Smart Email Assistant

Smart Email Assistant is an intelligent email management tool featuring a React frontend styled with CSS and a Spring Boot backend. The project includes two google chrome extension files that enhance its functionality.

## Project Overview

- **Frontend:** Built with React and styled using CSS for a dynamic and responsive user interface.
- **Backend:** Developed using Spring Boot to provide RESTful APIs and handle business logic.
- **Extensions:** Two extension files included to extend application capabilities (can be further customised).

## Features

- Smart reply from google gemini api
- Responsive and styled UI with CSS
- Secure and scalable backend services

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Java JDK 11 or above
- Maven or Gradle for Spring Boot
- Git

### Installation

#### Frontend Setup

cd frontend
npm install
npm start

#### Backend Setup

cd backend
./mvnw clean install # or ./gradlew build if using Gradle
./mvnw spring-boot:run # or ./gradlew bootRun

### Extensions

The two extension  [google chrome extensions on your local machines]. Place these files appropriately within the project structure.

## Configuration

- Frontend: Configure environment variables such as backend API URL in `.env` or other config files.
- Backend: Set necessary properties like database credentials and email service settings in `application.properties` or `application.yml`.

## Usage

- Run both frontend and backend servers as described above.
- Access the application at `http://localhost:3000` (default React port).
- Manage your emails efficiently with smart automation and a styled, user-friendly interface.

## Contributing

Contributions are welcome! Please fork the repo, create feature branches, and submit pull requests.



## Contact

For support or inquiries, contact Gourav Salaria at 01.gouravSalaria@gmail.com .
