import QuotesSection from "./QuotesSection";
import ReviewsSection from "./ReviewsSection";

export default function BookExtras({
  quotes,
  reviews,
  newQuote,
  newReview,
  setNewQuote,
  setNewReview,
  submitQuote,
  submitReview,
  userId
}) {
  return (
    <div className="book-extra-wrapper">
      <div className="book-extra">

        <QuotesSection
          quotes={quotes}
          newQuote={newQuote}
          setNewQuote={setNewQuote}
          submitQuote={submitQuote}
          userId={userId}
        />

        <ReviewsSection
          reviews={reviews}
          newReview={newReview}
          setNewReview={setNewReview}
          userId={userId}
        />

      </div>
    </div>
  );
}
