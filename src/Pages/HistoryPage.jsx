import { useOutletContext } from "react-router-dom";

export default function HistoryPage() {
  const { conversations } = useOutletContext();
return (
<div>
<h2>Saved Conversations</h2>
{conversations.map((c, i) => (
<div key={i}>
{c.messages.map((m, j) => (
<p key={j}>{m.role}: {m.text}</p>
))}
<p>Rating: {c.rating}</p>
<p>Feedback: {c.comment}</p>
</div>
))}
</div>
);
}