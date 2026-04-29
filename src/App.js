import React, { useState, useEffect } from 'react';
import { db } from './firebase'; 
import { ref, push, onValue, remove, update } from "firebase/database";
import './App.css';

function App() {
  const [noteText, setNoteText] = useState("");
  const [notesList, setNotesList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentNoteId, setCurrentNoteId] = useState(null);

  // Database se notes mangwana
  useEffect(() => {
    const notesRef = ref(db, 'notes/');
    onValue(notesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.keys(data).map(key => ({ id: key, ...data[key] }));
        setNotesList(list);
      } else {
        setNotesList([]);
      }
    });
  }, []);

  const handleAddOrUpdateNote = () => {
    if (noteText.trim() !== "") {
      const time = new Date().toLocaleString('en-PK', { hour: '2-digit', minute: '2-digit' });
      if (isEditing) {
        update(ref(db, `notes/${currentNoteId}`), { text: noteText, time: `Edited: ${time}` });
        setIsEditing(false);
        setCurrentNoteId(null);
      } else {
        push(ref(db, 'notes/'), { text: noteText, time: time });
      }
      setNoteText("");
    }
  };

  return (
    <div className="container-fluid min-vh-100 p-5" style={{ background: 'linear-gradient(to right, rgb(0, 180, 219), rgb(255, 142, 83))' }}>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h1 className="text-white text-center mb-4 font-weight-bold">My Sticky Notes</h1>
          
          <div className="input-group mb-4 shadow">
            <input 
              type="text" className="form-control p-3" placeholder="Write a note here..." 
              value={noteText} onChange={(e) => setNoteText(e.target.value)}
            />
            <button className={`btn ${isEditing ? 'btn-warning' : 'btn-dark'} px-4`} onClick={handleAddOrUpdateNote}>
              {isEditing ? "Update" : "Add Note"}
            </button>
          </div>

          <div className="row">
            {notesList.map((item) => (
              <div className="col-md-12 mb-3" key={item.id}>
                <div className="card shadow-lg" style={{ borderRadius: '15px', borderLeft: '10px solid #0f172a' }}>
                  <div className="card-body d-flex justify-content-between align-items-center">
                    <div>
                      <p className="card-text fs-4 fw-bold mb-0">{item.text}</p>
                      <small className="text-muted">{item.time}</small>
                    </div>
                    <div className="d-flex gap-2">
                      <button className="btn btn-outline-primary btn-sm" onClick={() => { setIsEditing(true); setCurrentNoteId(item.id); setNoteText(item.text); }}>Edit</button>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => remove(ref(db, `notes/${item.id}`))}>Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;