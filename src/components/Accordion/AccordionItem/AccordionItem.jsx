import { useBundleSummary } from "../../../hooks/useBundleSummary";
import { useBundleStore } from "../../../store/bundleStore";
import ProductCard from "../../ProductCard/ProductCard";
import CustomButton from "../../UI/CustomButton/CustomButton";

import "./AccordionItem.css";

export default function AccordionItem({ category }) {
  const activeStep = useBundleStore((state) => state.activeStep);
  const setActiveStep = useBundleStore((state) => state.setActiveStep);
  const isOpen = activeStep === category.slug;

  // get selected item by category
  const { getSelectedCountByCategory } = useBundleSummary();
  const selectedCount = getSelectedCountByCategory(category.slug);

  const nextStep = useBundleStore((state) => state.nextStep);

  return (
    <div
      className="accordion-item"
      style={isOpen ? { backgroundColor: "#EDF4FF" } : {}}
    >
      <span>Step {category.stepNumber} of 4</span>
      <button
        className="accordion-button"
        onClick={() => setActiveStep(category.slug)}
      >
        <div className="d-flex align-items-center gap-2">
          <img
            src={category.stepIcon}
            alt="accordion-item-icon"
            loading="lazy"
          />
          <span className="category-title">{category.title}</span>
        </div>
        <div className="accordion-item-selected-item">
          {selectedCount > 0 && <h5>{selectedCount} selected</h5>}
          {isOpen ? (
            <svg
              width="10"
              height="7"
              viewBox="0 0 10 7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.12248 0.209382C4.32189 -0.0697919 4.7368 -0.0697896 4.93621 0.209386L8.96458 5.84915C9.20096 6.18009 8.96439 6.63977 8.55771 6.63977L0.500897 6.63977C0.09421 6.63977 -0.142352 6.18008 0.0940317 5.84915L4.12248 0.209382Z"
                fill="#4E2FD2"
              />
            </svg>
          ) : (
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.40682 9.43039C6.20741 9.70956 5.7925 9.70956 5.59309 9.43038L1.56472 3.79062C1.32834 3.45968 1.5649 3 1.97159 3L10.0284 3C10.4351 3 10.6716 3.45969 10.4353 3.79062L6.40682 9.43039Z"
                fill="#4E2FD2"
              />
            </svg>
          )}
        </div>
      </button>

      {isOpen && (
        <div className="accordion-body">
          <div className="products-grid">
            {category.products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <div className="next-step">
            {category.nextStep && (
              <CustomButton
                onNextStep={() => nextStep(category.nextStep)}
                className="next-step-btn"
                children={`Next: Choose your ${category.nextStep}`}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
