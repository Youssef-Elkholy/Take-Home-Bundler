export const getSelectedProductsCount = (products, quantities) => {
  return products.filter((product) => {
    const productQuantities = quantities[product.slug];

    if (!productQuantities) return false;

    return Object.values(productQuantities).some((qty) => qty > 0);
  }).length;
};
