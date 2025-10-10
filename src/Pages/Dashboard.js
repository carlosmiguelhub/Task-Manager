import React, { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  orderBy,
} from "firebase/firestore";
import { db, auth } from "../firebase";
import BoardCard from "../components/Boardcard";
import "../Pages/Dashboard.css";

const Dashboard = () => {
  const [boards, setBoards] = useState([]);
  const [boardName, setBoardName] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      if (u) {
        setUser(u);
        fetchBoards(u.uid);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchBoards = async (uid) => {
    const q = query(
      collection(db, "boards"),
      where("createdBy", "==", uid),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    setBoards(querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  };

  const handleAddBoard = async (e) => {
    e.preventDefault();
    if (!boardName.trim() || !user) return;

    await addDoc(collection(db, "boards"), {
      name: boardName,
      createdBy: user.uid,
      createdAt: new Date(),
    });

    setBoardName("");
    fetchBoards(user.uid);
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-header">
        <h1>Welcome, {user?.displayName || "User"} 👋</h1>
        <p>Manage your boards and stay organized anywhere.</p>
      </div>

      <form onSubmit={handleAddBoard} className="board-form">
        <input
          type="text"
          placeholder="Enter new board name"
          value={boardName}
          onChange={(e) => setBoardName(e.target.value)}
        />
        <button type="submit">+ Add Board</button>
      </form>

      <div className="boards-list">
        {boards.length > 0 ? (
          boards.map((board) => <BoardCard key={board.id} board={board} />)
        ) : (
          <p className="no-board">No boards yet. Create one above!</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
