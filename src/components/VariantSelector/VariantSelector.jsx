import "./VariantSelector.css";

const VariantSelector = ({ variants, selectedVariant, onSelect }) => {
  return (
    <div className="product-variants">
      {variants &&
        variants.map((variant) => (
          <div
            key={variant.id}
            onClick={() => onSelect(variant.id)}
            className={`product-variant ${variant.id === selectedVariant ? "selected-product-variant" : ""}`}
          >
            <img src={variant.variantImg} alt="" />
            <span>{variant.name}</span>
          </div>
        ))}
    </div>
  );
};

export default VariantSelector;
