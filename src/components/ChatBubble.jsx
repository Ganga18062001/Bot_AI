export default function ChatBubble({ message, onLike }) {
if (message.role === "user") {
return <div className="chat user">{message.text}</div>;
}


return (
<div className="chat ai">
<p><span>{message.text}</span></p>
<div className="actions">
<button onClick={() => onLike(true)}>👍</button>
<button onClick={() => onLike(false)}>👎</button>
</div>
</div>
);
}