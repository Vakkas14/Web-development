import React, { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Note from "./components/Note.jsx";
import CreateArea from "./components/CreateArea.jsx";

const initialNotes = [
  {
    id: 1,
    title: "Delegation",
    content: "How many programmers does it take to change a light bulb? None — that's a hardware problem.",
  },
  {
    id: 2,
    title: "React Component Trees",
    content: "Lift state up to the nearest common parent and pass callbacks down via props.",
  },
];

export default function App() {
  const [notes, setNotes] = useState(initialNotes);

  function addNote(newNote) {
    if (!newNote.title.trim() && !newNote.content.trim()) return;
    setNotes((prev) => [{ ...newNote, id: Date.now() }, ...prev]);
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  return (
    <div className="app-shell">
      <Header />
      <main className="content">
        <CreateArea onAdd={addNote} />
        <div className="notes-grid">
          {notes.map((note) => (
            <Note
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              onDelete={deleteNote}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
