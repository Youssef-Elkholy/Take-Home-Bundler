import "./QuantityStepper.css";

function QuantityStepper({ quantity, onIncrease, onDecrease }) {
  return (
    <div className="quantity-stepper">
      <button
        className="stepper-btn"
        onClick={onDecrease}
        disabled={quantity === 0}
      >
        -
      </button>

      <span className="stepper-qty">{quantity}</span>

      <button
        className="stepper-btn"
        onClick={onIncrease}
        disabled={quantity === 10}
      >
        +
      </button>
    </div>
  );
}

export default QuantityStepper;
