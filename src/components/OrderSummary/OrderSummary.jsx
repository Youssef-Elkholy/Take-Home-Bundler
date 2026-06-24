import toast from "react-hot-toast";
import { useBundleSummary } from "../../hooks/useBundleSummary";
import { useBundleStore } from "../../store/bundleStore";
import CustomButton from "../UI/CustomButton/CustomButton";

// images
import warranty_logo from "../../assets/warranty_logo.png";
// css file
import "./OrderSummary.css";

const OrderSummary = () => {
  const { total, originalTotal, savings } = useBundleSummary();

  const saveSystem = useBundleStore((state) => state.saveSystem);

  const handleSaveSystem = () => {
    saveSystem();

    toast.success("Your security system has been saved.");
  };

  return (
    <>
      <div className="warranty-section">
        <div className="top-section">
          <img
            src={warranty_logo}
            alt="warranty_logo"
            loading="lazy"
            width={100}
            height={100}
          />
          <div className="top-section-info">
            <h4>30-day hassle-free returns</h4>
            <p>
              If you're not totally in love with the product, we will refund you
              100%.
            </p>
          </div>
        </div>
        <div className="bottom-section">
          <span className="price-badge">as low as $19.19/mo</span>
          <div className="total-price">
            <span className="old-price">
              ${(originalTotal + 5.99).toFixed(2)}
            </span>
            <span className="new-price">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      <p className="saving-text">
        Congrats! You’re saving ${(savings + 5.99).toFixed(2)} on your security
        bundle!
      </p>
      <CustomButton className="checkout-btn" children={"Checkout"} />
      <CustomButton
        onNextStep={handleSaveSystem}
        className="saving-btn"
        children={"Save my system for later"}
      />
    </>
  );
};

export default OrderSummary;
