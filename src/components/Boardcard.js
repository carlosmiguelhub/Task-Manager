import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import "../Pages/Dashboard.css";
import { MoreVertical } from "lucide-react"; // modern icon (you already use lucide-react)

const BoardCard = ({ board }) => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(board.name);

  const openBoard = () => {
    navigate(`/board/${board.id}`);
  };

  const handleMenuToggle = (e) => {
    e.stopPropagation();
    setMenuOpen(!menuOpen);
  };

  const handleEdit = async (e) => {
    e.stopPropagation();
    if (!newName.trim()) return;
    await updateDoc(doc(db, "boards", board.id), { name: newName });
    setIsEditing(false);
    setMenuOpen(false);
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this board?")) {
      await deleteDoc(doc(db, "boards", board.id));
    }
  };

  return (
    <div className="board-card" onClick={openBoard}>
      <div className="board-card-header">
        {isEditing ? (
          <form onSubmit={handleEdit} className="edit-form" onClick={(e) => e.stopPropagation()}>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              autoFocus
            />
            <button type="submit">Save</button>
          </form>
        ) : (
          <h3>{board.name}</h3>
        )}

        <div className="menu-container" onClick={(e) => e.stopPropagation()}>
          <MoreVertical className="menu-icon" onClick={handleMenuToggle} />
          {menuOpen && (
            <div className="menu-dropdown">
              <p onClick={() => setIsEditing(true)}>✏️ Edit</p>
              <p onClick={handleDelete}>🗑️ Delete</p>
            </div>
          )}
        </div>
      </div>

      <p className="board-date">
        Created{" "}
        {board.createdAt?.seconds
          ? new Date(board.createdAt.seconds * 1000).toLocaleDateString()
          : "Recently"}
      </p>
    </div>
  );
};

export default BoardCard;
