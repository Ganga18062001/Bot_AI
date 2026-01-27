import { Link, useNavigate } from "react-router-dom";


export default function Sidebar({ conversations }) {
  const navigate = useNavigate();

return (
<aside className="sidebar">
<header><h1>Bot AI</h1></header>
<nav>
<a href="/">New Chat</a>
<Link to="/history">Past Conversations</Link>
<Link to="/feedback">All Feedback</Link>
</nav>
<p>Saved: {conversations.length}</p>
</aside>
);
}
