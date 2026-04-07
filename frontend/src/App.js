import React, { useState, useEffect, useCallback } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

// API base URL — in production (Docker), Nginx proxies /api to the backend
const API_URL = '/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Show toast notification
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Fetch all students
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch students');
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
      showToast('Failed to load students', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // Add a new student
  const addStudent = async (student) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
      });
      if (!response.ok) throw new Error('Failed to add student');
      await fetchStudents();
      showToast('Student added successfully!');
    } catch (error) {
      console.error('Error adding student:', error);
      showToast('Failed to add student', 'error');
    }
  };

  // Update a student
  const updateStudent = async (id, student) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
      });
      if (!response.ok) throw new Error('Failed to update student');
      setEditingStudent(null);
      await fetchStudents();
      showToast('Student updated successfully!');
    } catch (error) {
      console.error('Error updating student:', error);
      showToast('Failed to update student', 'error');
    }
  };

  // Delete a student
  const deleteStudent = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete student');
      await fetchStudents();
      showToast('Student deleted successfully!');
    } catch (error) {
      console.error('Error deleting student:', error);
      showToast('Failed to delete student', 'error');
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>📚 Student Management</h1>
        <p>Full-Stack Application — Spring Boot + React + MySQL</p>
        <span className="badge">🐳 Dockerized</span>
      </header>

      {/* Main Content */}
      <div className="main-layout">
        {/* Form Section */}
        <StudentForm
          onAdd={addStudent}
          onUpdate={updateStudent}
          editingStudent={editingStudent}
          onCancelEdit={() => setEditingStudent(null)}
        />

        {/* List Section */}
        <StudentList
          students={students}
          loading={loading}
          onEdit={setEditingStudent}
          onDelete={deleteStudent}
        />
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === 'success' ? '✅' : '❌'} {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
