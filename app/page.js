"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState(null);

  // Submit Student Form
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setSuccess("");
    const method = editingStudentId ? "PUT" : "POST";
    const studentData = {
      name,
      email,
      age,
      department,
    };

    const requestData = editingStudentId
      ? { id: editingStudentId, ...studentData }
      : studentData;
    fetch("/api/students", {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to add student!");
        }

        return response.json();
      })
      .then((data) => {
        if (editingStudentId) {
          setStudents((previousStudents) => {
            return previousStudents.map((student) =>
              student._id === editingStudentId ? data.student : student,
            );
          });
        } else {
          setStudents((previousStudents) => {
            return [...previousStudents, data.student];
          });
        }
        setSuccess(
          editingStudentId
            ? "Student updated successfully!"
            : "Student added successfully!",
        );

        setName("");
        setEmail("");
        setAge("");
        setDepartment("");
        setEditingStudentId(null);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }; // IMPORTANT: handleSubmit ends here!
  const handleDelete = (id) => {
    const answer = confirm("Are you sure you want to delete this student?");
    if (!answer) {
      return;
    }
    setError("");
    setSuccess("");
    fetch("/api/students", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to delete student!");
        }

        return response.json();
      })
      .then((data) => {
        setStudents((previousStudents) => {
          return previousStudents.filter((student) => student._id !== id);
        });
        setSuccess("Student deleted successfully!");
      })
      .catch((error) => {
        setError(error.message);
      });
  };
  const handleEdit = (student) => {
    setName(student.name);
    setEmail(student.email);
    setAge(student.age.toString());
    setDepartment(student.department);
    setEditingStudentId(student._id);
  };

  // Fetch Students
  useEffect(() => {
    fetch("/api/students")
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setStudents(data.students);
      });
  }, []);

  return (
    <main className="container">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-label">STUDENT ADMINISTRATION</span>

          <h1>Student Management System</h1>

          <p>Manage your students, records and information in one place.</p>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card blue-card">
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
          <p>Registered students</p>
        </div>

        <div className="stat-card purple-card">
          <h3>Active Records</h3>
          <h2>{students.length}</h2>
          <p>Available student records</p>
        </div>

        <div className="stat-card cyan-card">
          <h3>Departments</h3>
          <h2>{new Set(students.map((student) => student.department)).size}</h2>
          <p>Unique departments</p>
        </div>
      </div>
      <section className="form-card">
        <div className="section-heading">
          <h2>{editingStudentId ? "Edit Student" : "Add New Student"}</h2>

          <p>Enter student information below</p>
        </div>

        <form onSubmit={handleSubmit} className="student-form">
          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Enter student email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Enter student age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Enter department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading
              ? "Saving..."
              : editingStudentId
                ? "Update Student"
                : "Add Student"}
          </button>
        </form>
      </section>
      {error && <p className="error-message">{error}</p>}

      {success && <p className="success-message">{success}</p>}

      <section className="students-card">
        <div className="section-heading">
          <h2>Student Directory</h2>
          <p>View and manage all registered students</p>
        </div>

        <div className="table-wrapper">
          <table className="students-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No students found! Add your first student above.
                  </td>
                </tr>
              ) : (
                students.map((student) => {
                  return (
                    <tr key={student._id}>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.age}</td>
                      <td>{student.department}</td>
                      <td>
                        <button
                          className="edit-button"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(student._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
