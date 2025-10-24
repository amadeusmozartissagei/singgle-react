// Initial notes data
const initialNotes = [
  {
    id: 'notes-1',
    title: "Babel",
    body: "Babel merupakan tools open-source yang digunakan untuk mengubah sintaks ECMAScript 2015+ menjadi sintaks yang didukung oleh JavaScript engine versi lama. Babel sering dipakai ketika kita menggunakan sintaks terbaru termasuk sintaks JSX.",
    archived: false,
    createdAt: '2022-04-14T04:27:34.572Z'
  },
  {
    id: 'notes-2',
    title: "React",
    body: "React adalah library JavaScript yang digunakan untuk membangun user interface, terutama untuk aplikasi web. React memungkinkan kita untuk membuat komponen UI yang dapat digunakan kembali.",
    archived: false,
    createdAt: '2022-04-15T10:30:45.123Z'
  },
  {
    id: 'notes-3',
    title: "JavaScript ES6",
    body: "ES6 (ECMAScript 2015) memperkenalkan banyak fitur baru seperti arrow functions, destructuring, template literals, dan banyak lagi yang membuat JavaScript lebih modern dan powerful.",
    archived: true,
    createdAt: '2022-04-16T14:20:15.456Z'
  }
];

// Notes service for managing notes data
class NotesService {
  constructor() {
    this.notes = [...initialNotes];
  }

  // Get all notes
  getAllNotes() {
    return this.notes;
  }

  // Get active notes (not archived)
  getActiveNotes() {
    return this.notes.filter(note => !note.archived);
  }

  // Get archived notes
  getArchivedNotes() {
    return this.notes.filter(note => note.archived);
  }

  // Get note by ID
  getNoteById(id) {
    return this.notes.find(note => note.id === id);
  }

  // Add new note
  addNote(title, body) {
    const newNote = {
      id: `notes-${+new Date()}`,
      title: title.trim(),
      body: body.trim(),
      archived: false,
      createdAt: new Date().toISOString()
    };
    
    this.notes.unshift(newNote);
    return newNote;
  }

  // Delete note
  deleteNote(id) {
    const noteIndex = this.notes.findIndex(note => note.id === id);
    if (noteIndex !== -1) {
      this.notes.splice(noteIndex, 1);
      return true;
    }
    return false;
  }

  // Archive note
  archiveNote(id) {
    const note = this.getNoteById(id);
    if (note) {
      note.archived = true;
      return true;
    }
    return false;
  }

  // Unarchive note
  unarchiveNote(id) {
    const note = this.getNoteById(id);
    if (note) {
      note.archived = false;
      return true;
    }
    return false;
  }

  // Search notes by title
  searchNotes(query, archived = false) {
    const filteredNotes = archived ? this.getArchivedNotes() : this.getActiveNotes();
    
    if (!query.trim()) {
      return filteredNotes;
    }
    
    return filteredNotes.filter(note => 
      note.title.toLowerCase().includes(query.toLowerCase())
    );
  }
}

// Create singleton instance
const notesService = new NotesService();

export default notesService;
