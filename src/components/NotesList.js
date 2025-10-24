import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import notesService from '../services/notesService';
import './NotesList.css';

function NotesList() {
  const [notes, setNotes] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  useEffect(() => {
    const query = searchParams.get('search') || '';
    const filteredNotes = notesService.searchNotes(query);
    setNotes(filteredNotes);
    setSearchQuery(query);
  }, [searchParams]);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.trim()) {
      setSearchParams({ search: query });
    } else {
      setSearchParams({});
    }
  };

  const handleDeleteNote = (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      notesService.deleteNote(noteId);
      const query = searchParams.get('search') || '';
      const filteredNotes = notesService.searchNotes(query);
      setNotes(filteredNotes);
    }
  };

  const handleArchiveNote = (noteId) => {
    notesService.archiveNote(noteId);
    const query = searchParams.get('search') || '';
    const filteredNotes = notesService.searchNotes(query);
    setNotes(filteredNotes);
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

  return (
    <div className="notes-list">
      <div className="notes-header">
        <h2>Active Notes</h2>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search notes by title..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-input"
          />
        </div>
      </div>

      {notes.length === 0 ? (
        <div className="empty-state">
          <p>{searchQuery ? 'No notes found matching your search.' : 'Tidak ada catatan'}</p>
        </div>
      ) : (
        <div className="notes-grid">
          {notes.map(note => (
            <div key={note.id} className="note-card">
              <div className="note-content">
                <h3 className="note-title">
                  <Link to={`/notes/${note.id}`}>{note.title}</Link>
                </h3>
                <p className="note-body">{note.body}</p>
                <p className="note-date">{formatDate(note.createdAt)}</p>
              </div>
              
              <div className="note-actions">
                <Link to={`/notes/${note.id}`} className="btn btn-primary">
                  View Detail
                </Link>
                <button 
                  onClick={() => handleArchiveNote(note.id)}
                  className="btn btn-secondary"
                >
                  Archive
                </button>
                <button 
                  onClick={() => handleDeleteNote(note.id)}
                  className="btn btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotesList;
