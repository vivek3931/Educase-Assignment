# School Management System API

A robust Node.js and Express-based REST API for managing school data and calculating geographical proximity. This project allows users to add schools with their coordinates and retrieve a list of schools sorted by distance from a specific location.

## 🚀 Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Environment Management**: dotenv
- **Development Tools**: Nodemon

## 🛠️ Installation & Local Setup

### 1. Clone the Repository
```bash
git clone https://github.com/vivek3931/Educase-Assignment.git
cd Educase-Assignment
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Database Configuration
1. Create a MySQL database named `school_management`.
2. Execute the following SQL to create the table:
   ```sql
   CREATE TABLE schools (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       address VARCHAR(255) NOT NULL,
       latitude FLOAT NOT NULL,
       longitude FLOAT NOT NULL
   );
   ```

### 4. Environment Variables
Create a `.env` file in the root directory and add your credentials:
```env
PORT=3000
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=pass_here
DB_NAME=school_management
```

### 5. Run the Server
```bash
# For development
npm run dev

# For production
npm start
```

## 🔌 API Endpoints

### 1. Add School
Adds a new school to the database.

- **Endpoint**: `/addSchool`
- **Method**: `POST`
- **Payload**:
  ```json
  {
    "name": "Mumbai University",
    "address": "Mumbai, Maharashtra 400098",
    "latitude": 19.1185,
    "longitude": 72.9116
  }
  ```
- **Success Response**: `201 Created`

### 2. List Schools
Fetches all schools and sorts them by proximity to the user's location.

- **Endpoint**: `/listSchools`
- **Method**: `GET`
- **Query Parameters**:
  - `latitude`: User's current latitude (e.g., `19.234343`)
  - `longitude`: User's current longitude (e.g., `-73.87634324`)
- **Success Response**: `200 OK` (Returns a list of schools with a `distance` field in km)

## 🌐 Deployment
The API is designed to be easily deployable on platforms like Render, Railway, or Heroku. 

**Deployment Link**: https://educase-g6m7.onrender.com/listSchools?latitude=19.234343&longitude=73.87634324

---
Developed as part of the Educase Backend Assignment.
