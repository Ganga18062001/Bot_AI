import { Link } from "react-router-dom";


export default function Sidebar({ conversations }) {
return (
<aside className="sidebar">
<h2>Bot AI</h2>
<nav>
<Link to="/">New Chat</Link>
<Link to="/history">Past Conversations</Link>
<Link to="/feedback">All Feedback</Link>
</nav>
<p>Saved: {conversations.length}</p>
</aside>
);
}