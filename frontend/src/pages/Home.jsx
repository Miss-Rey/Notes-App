import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    getNotes();
  }, []);

  const getNotes = () => {
    api
      .get("/api/notes/")
      .then((res) => setNotes(res.data))
      .catch(() => alert("Could not load notes"));
  };

  const deleteNote = (id) => {
    api
      .delete(`/api/notes/delete/${id}/`)
      .then((res) => {
        if (res.status === 204) getNotes();
        else alert("Failed to delete note");
      })
      .catch(() => alert("Failed to delete note"));
  };

  const createNote = (e) => {
    e.preventDefault();
    api
      .post("/api/notes/", { title, content })
      .then((res) => {
        if (res.status === 201) {
          setTitle("");
          setContent("");
          getNotes();
        } else alert("Failed to create note");
      })
      .catch(() => alert("Failed to create note"));
  };

  return (
    <div className="home">
      <Link to="/logout">Logout</Link>

      <h2>Notes</h2>
      {notes.map((note) => (
        <div className="note" key={note.id}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <small>{new Date(note.created_at).toLocaleDateString()}</small>
          <button onClick={() => deleteNote(note.id)}>Delete</button>
        </div>
      ))}

      <h2>Create a Note</h2>
      <form onSubmit={createNote}>
        <input
          type="text"
          placeholder="Title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content"
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Home;