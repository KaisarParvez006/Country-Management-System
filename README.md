# Country Information Management System

## Project Overview

Country Information Management System is a backend application built using Node.js, Express.js, MongoDB, JWT Authentication, Multer, and Cloudinary.

The application allows users to register and login securely. Authenticated users can manage country information and upload country flag images.

---

## Features

* User Registration
* User Login
* Password Hashing using bcrypt
* JWT Authentication
* Add Country Information
* View All Countries
* View Single Country
* Update Country Details
* Delete Country
* Upload Country Flag Images
* Store Images in Cloudinary
* Store Data in MongoDB Atlas

---

## Technologies Used

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT (JSON Web Token)
* bcrypt
* Multer
* Cloudinary
* Postman
* Git & GitHub
* Render

---

## Project Structure

```
config/
controller/
middleware/
models/
routes/
uploads/
index.js
package.json
```

---

## API Endpoints

### Authentication APIs

#### Register User

```
POST /api/register
```

#### Login User

```
POST /api/login
```

---

### Country APIs

#### Add Country

```
POST /api/add/country
```

#### Get All Countries

```
GET /api/get/country
```

#### Get Country By ID

```
GET /api/get/country/:id
```

#### Update Country

```
PUT /api/update/country/:id
```

#### Delete Country

```
DELETE /api/delete/country/:id
```

---

## Environment Variables

Create a `.env` file and add:

```
URI=your_mongodb_uri
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
JWT_SECRET=
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Run the server:

```bash
npm start
```

or

```bash
nodemon index.js
```

---

## Deployment

The project is deployed using Render.

---

## Author

Parvez

Backend Developer | Computer Science Student
