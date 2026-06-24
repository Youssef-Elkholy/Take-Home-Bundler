import "./ReviewSection.css";

import ReviewItem from "./ReviewItem";


function ReviewSection({ title, items }) {
  return (
    <section className="review-section">
      <h3>{title !== "protection" ? title : "accessories"}</h3>
      {items.map((item) => (
        <ReviewItem key={`${item.productSlug}-${item.variantId}`} item={item} />
      ))}
      <hr className="mt-2" />
    </section>
  );
}

export default ReviewSection;
