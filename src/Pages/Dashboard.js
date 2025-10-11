import React, { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  orderBy,
  doc,
  getDoc,
} from "firebase/firestore";
import { db, auth } from "../firebase";
import BoardCard from "../components/Boardcard";
import "../Pages/Dashboard.css";
import DashNavbar from "../components/DashNavbar";

const Dashboard = () => {
  const [boards, setBoards] = useState([]);
  const [boardName, setBoardName] = useState("");
  const [user, setUser] = useState(null);
  const [userName, setUserName] = useState("User");

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (u) => {
      if (u) {
        setUser(u);
        fetchBoards(u.uid);

        try {
          // 🔹 Try to fetch the name from Firestore “users” collection
          const userDoc = await getDoc(doc(db, "users", u.uid));
          if (userDoc.exists()) {
            setUserName(userDoc.data().name);
          } else {
            // 🔹 Fallback to Firebase displayName if available
            setUserName(u.displayName || "User");
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          setUserName(u.displayName || "User");
        }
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
    <>
      <DashNavbar />
      <div className="dashboard-wrapper">
        <div className="dashboard-header">
          <h1>Welcome, {userName} 👋</h1>
          <p>Manage your boards and stay organized anywhere.</p>
        </div>

        {/* 🔹 Add board form with tooltip */}
        <form onSubmit={handleAddBoard} className="board-form">
          <div className="addboard-wrapper">
            <input
              type="text"
              placeholder="Enter new board name"
              value={boardName}
              onChange={(e) => setBoardName(e.target.value)}
            />

            <div className="addboard-tooltip-container">
              <button type="submit" className="addboard-btn">
                + Add Board
              </button>
              <div className="addboard-tooltip">
                💡 Create a new board where you can organize your tasks, track progress,
                and stay productive!
              </div>
            </div>
          </div>
        </form>

        {/* 🔹 Boards list */}
        <div className="boards-list">
          {boards.length > 0 ? (
            boards.map((board) => <BoardCard key={board.id} board={board} />)
          ) : (
            <p className="no-board">No boards yet. Create one above!</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
