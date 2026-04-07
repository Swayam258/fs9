import React from 'react';

function StudentList({ students, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="card">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="student-list-header">
        <h2 className="card-title" style={{ marginBottom: 0 }}>
          <span className="icon">📋</span>
          Student Records
        </h2>
        <span className="student-count">{students.length} students</span>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎓</div>
          <p>No students found. Add your first student!</p>
        </div>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>
                  <span className="student-name">{student.name}</span>
                </td>
                <td>
                  <span className="student-email">{student.email}</span>
                </td>
                <td>
                  <span className="student-course">{student.course}</span>
                </td>
                <td>
                  <div className="actions">
                    <button
                      className="btn-icon btn-edit"
                      onClick={() => onEdit(student)}
                      title="Edit student"
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-icon btn-delete"
                      onClick={() => onDelete(student.id)}
                      title="Delete student"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
