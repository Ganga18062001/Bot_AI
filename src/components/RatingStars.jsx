export default function RatingStars({ rating, setRating }) {
return (
<div>
{[1, 2, 3, 4, 5].map(num => (
<span
key={num}
onClick={() => setRating(num)}
style={{ cursor: "pointer", color: num <= rating ? "gold" : "gray" }}
>
★
</span>
))}
</div>
);
}