import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import notesService from '../services/notesService';
import './NoteDetail.css';

function NoteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundNote = notesService.getNoteById(id);
    if (foundNote) {
      setNote(foundNote);
    }
    setLoading(false);
  }, [id]);

  const handleDeleteNote = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      notesService.deleteNote(id);
      navigate('/');
    }
  };

  const handleArchiveNote = () => {
    if (note.archived) {
      notesService.unarchiveNote(id);
    } else {
      notesService.archiveNote(id);
    }
    navigate(note.archived ? '/' : '/archived');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!note) {
    return (
      <div className="not-found">
        <h2>Note not found</h2>
        <p>The note you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary">Back to Notes</Link>
      </div>
    );
  }

  return (
    <div className="note-detail">
      <div className="note-detail-header">
        <Link to={note.archived ? '/archived' : '/'} className="back-link">
          ← Back to {note.archived ? 'Archived' : 'Active'} Notes
        </Link>
        
        <div className="note-actions">
          <button 
            onClick={handleArchiveNote}
            className="btn btn-secondary"
          >
            {note.archived ? 'Unarchive' : 'Archive'}
          </button>
          <button 
            onClick={handleDeleteNote}
            className="btn btn-danger"
          >
            Delete
          </button>
        </div>
      </div>

      <article className="note-content">
        <header className="note-header">
          <h1 className="note-title">{note.title}</h1>
          <time className="note-date">{formatDate(note.createdAt)}</time>
        </header>
        
        <div className="note-body">
          {note.body.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
}

export default NoteDetail;
