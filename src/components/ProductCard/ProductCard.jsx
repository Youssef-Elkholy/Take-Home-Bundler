import "./ProductCard.css";
import { truncateText } from "../../utils/helpers";
import VariantSelector from "../VariantSelector/VariantSelector";
import { useBundleStore } from "../../store/bundleStore";
import QuantityStepper from "../QuantityStepper/QuantityStepper";

const ProductCard = ({ product }) => {
  // variants
  const selectedVariants = useBundleStore((state) => state.selectedVariants);
  const setSelectedVariant = useBundleStore(
    (state) => state.setSelectedVariant,
  );
  const activeVariant =
    selectedVariants[product.slug] || product.variants?.[0]?.id || "default";
  const hasVariants = product.variants.length > 0;

  // product quantities
  const quantities = useBundleStore((state) => state.quantities);
  const qty = quantities[product.slug]?.[activeVariant] || 0;
  const increaseQty = useBundleStore((state) => state.increaseQty);
  const decreaseQty = useBundleStore((state) => state.decreaseQty);

  // checking if the user have any quantities in any variants
  const isSelected = Object.values(quantities[product.slug] || {}).some(
    (qty) => qty > 0,
  );

  return (
    <div
      className={`product-card ${isSelected ? "selected-product-card" : ""}`}
    >
      {/* discount badge */}
      {product.price.discount && (
        <span className="disc-badge">Save {product.price.discount}%</span>
      )}

      <div>
        <div className="img-wrapper">
          <img
            className="product-img"
            src={product.productImg}
            alt={product.name}
            loading="lazy"
          />
        </div>
        <h2 className="product-title">{product.title}</h2>
        <div className="product-content">
          <span>{truncateText(product.description, 100)}</span>
          <a href="#">Learn More</a>
        </div>
      </div>
      {/* variants */}
      {hasVariants && (
        <VariantSelector
          variants={product.variants}
          selectedVariant={activeVariant}
          onSelect={(variantId) => setSelectedVariant(product.slug, variantId)}
        />
      )}
      {/* product card footer */}
      <div className="product-card-footer">
        <QuantityStepper
          quantity={qty}
          onIncrease={() => increaseQty(product.slug, activeVariant)}
          onDecrease={() => decreaseQty(product.slug, activeVariant)}
        />
        <div className="product-price">
          {product.price.oldPrice && (
            <span className="old-price">${product.price.oldPrice}</span>
          )}
          <span className="new-price">
            {product.price.isFree ? "FREE" : `$${product.price.newPrice}`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
