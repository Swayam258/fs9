import React, { useState, useEffect } from 'react';

function StudentForm({ onAdd, onUpdate, editingStudent, onCancelEdit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: '',
  });

  // Populate form when editing
  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        email: editingStudent.email,
        course: editingStudent.course,
      });
    } else {
      setFormData({ name: '', email: '', course: '' });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.course) return;

    if (editingStudent) {
      onUpdate(editingStudent.id, formData);
    } else {
      onAdd(formData);
    }

    setFormData({ name: '', email: '', course: '' });
  };

  return (
    <div className="card">
      <h2 className="card-title">
        <span className="icon">{editingStudent ? '✏️' : '➕'}</span>
        {editingStudent ? 'Edit Student' : 'Add Student'}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="e.g. John Doe"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="e.g. john@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="course">Course</label>
          <input
            id="course"
            type="text"
            name="course"
            placeholder="e.g. Computer Science"
            value={formData.course}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          {editingStudent ? '💾 Update Student' : '➕ Add Student'}
        </button>

        {editingStudent && (
          <button
            type="button"
            className="btn btn-cancel"
            onClick={onCancelEdit}
          >
            ✕ Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default StudentForm;
