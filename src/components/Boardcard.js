import React from "react";
import { useNavigate } from "react-router-dom";
import "../Pages/Dashboard.css";

const BoardCard = ({ board }) => {
  const navigate = useNavigate();

  const openBoard = () => {
    navigate(`/board/${board.id}`);
  };

  return (
    <div className="board-card" onClick={openBoard}>
      <h3>{board.name}</h3>
      <p>Created {new Date(board.createdAt.seconds * 1000).toLocaleDateString()}</p>
    </div>
  );
};

export default BoardCard;
