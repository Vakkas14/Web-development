import React from "react";

export default function Note({ id, title, content, onDelete }) {
  return (
    <article className="note">
      <h2>{title || "Untitled"}</h2>
      <p>{content}</p>
      <button type="button" onClick={() => onDelete(id)} aria-label="Delete note">
        DELETE
      </button>
    </article>
  );
}
