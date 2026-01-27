import { useState } from "react";
import { useOutletContext } from "react-router-dom";

export default function FeedbackPage() {
  const { conversations } = useOutletContext();
const [filter, setFilter] = useState(0);


const data = filter ? conversations.filter(c => c.rating === filter) : conversations;


return (
<div>
<h2>All Feedback</h2>
{[0,1,2,3,4,5].map(n => (
<button key={n} onClick={() => setFilter(n)}>
{n === 0 ? "All" : n}
</button>
))}
{data.map((c, i) => (
<div key={i}>
<p>Rating: {c.rating}</p>
<p>{c.comment}</p>
</div>
))}
</div>
);
}