import React, { useState } from "react";

export default function CreateArea({ onAdd }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [note, setNote] = useState({ title: "", content: "" });

  function handleChange(event) {
    const { name, value } = event.target;
    setNote((prev) => ({ ...prev, [name]: value }));
  }

  function submitNote(event) {
    event.preventDefault();
    onAdd(note);
    setNote({ title: "", content: "" });
    setIsExpanded(false);
  }

  return (
    <form className="create-note" onSubmit={submitNote}>
      {isExpanded && (
        <input
          name="title"
          onChange={handleChange}
          value={note.title}
          placeholder="Title"
        />
      )}
      <textarea
        name="content"
        onClick={() => setIsExpanded(true)}
        onChange={handleChange}
        value={note.content}
        placeholder="Take a note..."
        rows={isExpanded ? 3 : 1}
      />
      {isExpanded && (
        <button type="submit" aria-label="Add note">
          +
        </button>
      )}
    </form>
  );
}
