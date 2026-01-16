import { useState, useEffect, useCallback } from "react";
import api from "../api";
import Note from "../components/Note";
import "../styles/Home.css";

function Home () {
    const [notes, setNotes] = useState([]);
    const [content, setContent] = useState("");
    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    

    // Improve getNotes with AbortController and async/await
    const getNotes = useCallback(async (signal) => {
        try {
            const res = await api.get("/api/notes/", { signal });
            setNotes(res.data);
        } catch (err) {
            if (err.name !== "CanceledError") {
                console.error("Error fetching notes:", err);
            }
        } finally {
            setFetching(false);
        }
    }, []);

    // const getNotes = () => {
    //     api
    //        .get("/api/notes/")
    //        .then((res) => res.data)
    //        .then((data) => { setNotes(data); console.log(data) })
    //        .catch((err) => alert(err));
    // }

    // Improved useEffect

    useEffect(() => {
        const controller = new AbortController();
        getNotes(controller.signal);
        return () => controller.abort();  // Cleanup on unmount
    }, [getNotes]);
    // useEffect(() => {
    //     getNotes();
    // }, []);

    // Improved deleteNote with Optimistic Updates
    const deleteNote = async (noteId) => {
        if (!window.confirm("Are you sure you want to delete this note?")) return;

        // Save original for rollback
        const previousNotes = [...notes];

        // Optimistically remove from UI
        setNotes(notes.filter((note) => note.id !== noteId));

        try {
            const res = await api.delete(`/api/notes/delete/${noteId}/`);
            if (res.status !== 204) throw new Error();
        } catch (error) {
            alert("Failed to delete note. Rolling back...");
            setNotes(previousNotes); // Rollback UI if API fails
        }
    };

    // const deleteNote = (noteId) => {
    //     api.delete(`/api/notes/delete/${noteId}/`)
    //         .then((res) => {
    //             if (res.status === 204){
    //                 alert(`Note with id:${noteId} deleted successfully!`);
    //             } else {
    //                 alert(`Failed to delete note with id: ${noteId}!`);
    //             }
    //         })
    //         .catch((error) => alert(error));
    //     getNotes();
    // }

    // Improved createNote with error handling and state reset
    const createNote = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await api.post("/api/notes/", { content, title });
            if (res.status === 201) {
                alert(`New note [${title}] created successfully!`);
                setTitle(""); // Clear inputs after success
                setContent("");
                getNotes();  // Fetch fresh list after successful creation
            }
        } catch (error) {
            // Check for specific backend errors (like the "author" field error we fixed)
            const errorMsg = error.response?.data
                ? JSON.stringify(error.response.data)
                : error.message;
            alert("Error creating note: " + errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="home-container">
            <div>
                <h2>Notes</h2>
                { fetching ? (
                    <p>Loading notes...</p>
                ): notes.length === 0 ? (
                    <p>No notes found. Create your first one below!</p>
                ) : (
                    notes.map((note) => (
                        <Note note={note} onDelete={deleteNote} key={note.id} />
                    ))
                )}

            </div>

            <hr />

            <h2 className="new-note-heading">Create a Note</h2>
            <form onSubmit={ createNote }>
                <label htmlFor="title">Title:</label>
                <br />
                <input 
                    type="text"
                    id="title"
                    name="title"
                    value={ title }
                    required
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Note title..."
                    disabled={loading}
                    // className="form-input"
                />
                <br />
                <label htmlFor="content">Content:</label>
                <br />
                <textarea 
                    id="content"
                    name="content"
                    value={ content }
                    required
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your note here..."
                    disabled={loading}
                    // className="form-input"
                />
                <br />
                <button type="submit" disabled={loading}>
                    { loading ? "Creating" : "Submit"}
                </button>

            </form>
        </div>
    );
}

export default Home;