import { Link, useNavigate } from "react-router-dom";


export default function Sidebar({ conversations }) {
  const navigate = useNavigate();

return (
<aside className="sidebar">
<header>Bot AI</header>
<nav>
<button onClick={() => navigate("/")}>New Chat</button>
<Link to="/history">Past Conversations</Link>
<Link to="/feedback">All Feedback</Link>
</nav>
<p>Saved: {conversations.length}</p>
</aside>
);
}
