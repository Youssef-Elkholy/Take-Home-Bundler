import { useMemo } from "react";
import { useBundleStore } from "../store/bundleStore";
import bundleData from "../data/bundleData";

export const useBundleSummary = () => {
  const quantities = useBundleStore((state) => state.quantities);

  return useMemo(() => {
    const reviewItems = [];

    const groupedItems = {};

    const selectedCounts = {};

    // initialize grouped categories
    bundleData.categories.forEach((category) => {
      groupedItems[category.slug] = [];
      selectedCounts[category.slug] = 0;
    });

    bundleData.categories.forEach((category) => {
      category.products.forEach((product) => {
        const productQuantities = quantities[product.slug];

        if (!productQuantities) return;

        let isProductSelected = false;

        Object.entries(productQuantities).forEach(([variantId, qty]) => {
          if (qty <= 0) return;

          isProductSelected = true;

          const variant = product.variants?.find(
            (item) => String(item.id) === String(variantId),
          );

          const reviewItem = {
            category: category.slug,

            productSlug: product.slug,

            productName: product.title,

            variantId,

            variantName: variant?.name || null,

            image: variant?.variantImg || product.productImg,

            qty,

            isfree: product.price.isFree,

            unitPrice: product.price.newPrice,

            oldUnitPrice: product.price.oldPrice,

            discountedLineTotal: product.price.newPrice * qty,

            originalLineTotal:
              (product.price.oldPrice || product.price.newPrice) * qty,
          };

          reviewItems.push(reviewItem);

          groupedItems[category.slug].push(reviewItem);
        });

        if (isProductSelected) {
          selectedCounts[category.slug] += 1;
        }
      });
    });

    const discountedTotal = reviewItems.reduce(
      (acc, item) => acc + item.discountedLineTotal,
      0,
    );

    const originalTotal = reviewItems.reduce(
      (acc, item) => acc + item.originalLineTotal,
      0,
    );

    const savings = originalTotal - discountedTotal;

    return {
      reviewItems,

      groupedItems,

      selectedCounts,

      getSelectedCountByCategory: (categorySlug) =>
        selectedCounts[categorySlug] || 0,

      total: discountedTotal,

      originalTotal,

      savings,
    };
  }, [quantities]);
};
