# Student Management System

A full-stack Student Management System built with **Next.js, React, MongoDB, and Mongoose**.

This application allows users to manage student records through a modern, responsive dashboard.

## Features

- Add new student records
- View all registered students
- Update existing student information
- Delete student records
- Confirmation before deleting
- Form validation and error handling
- Success and error notifications
- Responsive dashboard design
- MongoDB database integration
- REST API using Next.js Route Handlers

## Technologies Used

- Next.js
- React.js
- JavaScript
- MongoDB
- Mongoose
- HTML
- CSS
- Git and GitHub

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/junaidmukhtar152/nextjs-student-management-system.git
   ```

2. Open the project folder:

   ```bash
   cd nextjs-student-management-system
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env.local` file in the project root and add your MongoDB connection variable. Use the exact variable name expected by `lib/mongodb.js`.

   ```env
   MONGODB_URI=your_mongodb_connection_string
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

## API Endpoints

| Method | Endpoint        | Purpose          |
| ------ | --------------- | ---------------- |
| GET    | `/api/students` | Fetch students   |
| POST   | `/api/students` | Add a student    |
| PUT    | `/api/students` | Update a student |
| DELETE | `/api/students` | Delete a student |

## Project Structure

```text
app/
  about/
  api/
    students/
      route.js
  contact/
  services/
  students/
  globals.css
  layout.js
  page.js

components/
  Navbar.js
  Navbar.css

lib/
  mongodb.js
  models/
    Student.js
```

## Author

**Junaid Mukhtar**

GitHub: [@junaidmukhtar152](https://github.com/junaidmukhtar152)

---

_Built as a hands-on full-stack web development project._
