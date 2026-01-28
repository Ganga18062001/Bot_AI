import { useState } from "react";
import ChatBubble from "../components/ChatBubble";
import FeedbackSection from "../components/FeedbackSection";
import { SAMPLE_QA } from "../data/sampleData";

export default function ChatPage({ setConversations }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");


function handleSubmit(e) {
e.preventDefault();


const cleanedInput = input.toLowerCase().trim().replace(/[?]$/, '');
const response = SAMPLE_QA[cleanedInput] || "Sorry, Did not understand your query!";


setMessages(prev => [
...prev,
{ role: "user", text: input },
{ role: "ai", text: response, liked: null }
]);


setInput("");
}


function saveChat() {
setConversations(prev => [...prev, { messages, rating, comment }]);
}


return (
<div className="chat-page">
<header><h1>Bot AI</h1></header>


{messages.map((m, i) => (
<ChatBubble
key={i}
message={m}
onLike={val => {
const copy = [...messages];
copy[i].liked = val;
setMessages(copy);
}}
/>
))}


{messages.length > 0 && (
<FeedbackSection
rating={rating}
setRating={setRating}
comment={comment}
setComment={setComment}
/>
)}


<form onSubmit={handleSubmit}>
<input
placeholder="Message Bot AI..."
value={input}
onChange={e => setInput(e.target.value)}
/>
<button type="submit">Ask</button>
<button type="button" onClick={saveChat}>Save</button>
</form>
</div>
);
}