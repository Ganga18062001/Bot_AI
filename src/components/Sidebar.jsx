import { Link, useNavigate } from "react-router-dom";


export default function Sidebar({ conversations }) {
  const navigate = useNavigate();

return (
<aside className="sidebar">
<div><h2>Bot AI</h2></div>
<nav>
<a href="/">New Chat</a>
<Link to="/history">Past Conversations</Link>
<Link to="/feedback">All Feedback</Link>
</nav>
<div>Saved: {conversations.length}</div>
</aside>
);
}
