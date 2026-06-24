import QuantityStepper from "../QuantityStepper/QuantityStepper";
import { useBundleStore } from "../../store/bundleStore";

function ReviewItem({ item }) {
  const increaseQty = useBundleStore((state) => state.increaseQty);

  const decreaseQty = useBundleStore((state) => state.decreaseQty);

  let displayPrice;

  if (item.category === "plans") {
    displayPrice = `$${item.unitPrice}/mo`;
  } else if (item.isfree) {
    displayPrice = "FREE";
  } else {
    displayPrice = `$${item.unitPrice}`;
  }

  return (
    <div className="review-item">
      <div className="review-item-left">
        {item.category !== "plans" && (
          <img
            className="review-item-img"
            src={item.image}
            alt={item.productName}
          />
        )}

        {item.category === "plans" ? (
          <img src={item.image} alt={item.productName} />
        ) : (
          <h4>{item.productName}</h4>
        )}

        {item.variantName && (
          <>
            <strong className="text-danger">x</strong>
            <span className="mx-2 text-capitalize">{item.variantName}</span>
          </>
        )}
      </div>
      <div className="review-item-right">
        {item.category !== "plans" && (
          <QuantityStepper
            quantity={item.qty}
            onIncrease={() => increaseQty(item.productSlug, item.variantId)}
            onDecrease={() => decreaseQty(item.productSlug, item.variantId)}
          />
        )}

        <div className="review-item-right-price">
          {item.oldUnitPrice && (
            <span className="original">
              $
              {item.category === "plans"
                ? `${item.oldUnitPrice}/mo`
                : item.oldUnitPrice}
            </span>
          )}
          <span className="disc">{displayPrice}</span>
        </div>
      </div>
    </div>
  );
}

export default ReviewItem;
