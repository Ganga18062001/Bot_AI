import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar";
import ChatPage from "./Pages/ChatPage";
import HistoryPage from "./Pages/HistoryPage";
import FeedbackPage from "./Pages/FeedbackPage";

export default function App() {
  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem("conversations");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("conversations", JSON.stringify(conversations));
  }, [conversations]);

  return (
    <div className="app-layout">
      <Sidebar conversations={conversations} />

      <Routes>
        <Route
          path="/"
          element={<ChatPage setConversations={setConversations} />}
        />
        <Route
          path="/history"
          element={<HistoryPage conversations={conversations} />}
        />
        <Route
          path="/feedback"
          element={<FeedbackPage conversations={conversations} />}
        />
      </Routes>
    </div>
  );
}
