import React from "react";
import "../styles/Note.css"

function Note({ note, onDelete }) {
    // Date options
    const options = {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'}
    const formattedCreateDate = new Date(note.created_at).toLocaleDateString("en-US", options);
    const formattedModifyDate = new Date(note.modified_at).toLocaleDateString("en-US", options);
    return (
        <div className="note-container">
            <h2 className="note-title">{ note.title }</h2>
            <p className="note-content">{ note.content }</p>
            <p className="note-date">Date created: { formattedCreateDate }</p>
            <p className="note-date">Last modified: { formattedModifyDate }</p>

            <button className="delete-button" onClick={() => onDelete(note.id)}>
                Delete
            </button>
        </div>
    );
}

export default Note;