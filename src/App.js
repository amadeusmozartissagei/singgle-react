import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Components
import Header from './components/Header';
import NotesList from './components/NotesList';
import NoteDetail from './components/NoteDetail';
import AddNote from './components/AddNote';
import ArchivedNotes from './components/ArchivedNotes';
import NotFound from './components/NotFound';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<NotesList />} />
            <Route path="/notes/:id" element={<NoteDetail />} />
            <Route path="/notes/new" element={<AddNote />} />
            <Route path="/archived" element={<ArchivedNotes />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
