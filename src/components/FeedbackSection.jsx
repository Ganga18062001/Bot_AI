import RatingStars from "./RatingStars";


export default function FeedbackSection({ rating, setRating, comment, setComment }) {
return (
<div className="feedback">
<h4>Rate this conversation</h4>
<RatingStars rating={rating} setRating={setRating} />
<textarea
placeholder="Additional feedback"
value={comment}
onChange={e => setComment(e.target.value)}
/>
</div>
);
}