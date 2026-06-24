// src/store/bundleStore.js

import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialState = {
  activeStep: "cameras",

  selectedVariants: {
    "Wyze-Cam-v4": "white",
    "Wyze-Cam-Pan-v3": "white",
  },

  quantities: {
    // Cameras
    "Wyze-Cam-v4": {
      white: 1,
    },

    "Wyze-Cam-Pan-v3": {
      white: 2,
    },

    // Sensors
    "Wyze-Sense-Motion-Sensor": {
      default: 2,
    },

    "Wyze-Sense-Hub-(Required)": {
      default: 1,
    },

    // Accessories
    "Wyze-MicroSD-Card(256GB)": {
      default: 2,
    },

    // Plan
    "Cam-Unlimited-Plan": {
      default: 1,
    },
  },
};

export const useBundleStore = create(
  persist(
    (set) => ({
      ...initialState,

      setActiveStep: (step) =>
        set({
          activeStep: step,
        }),

      nextStep: (nextStepSlug) =>
        set({
          activeStep: nextStepSlug,
        }),

      setSelectedVariant: (productSlug, variantId) =>
        set((state) => ({
          selectedVariants: {
            ...state.selectedVariants,

            [productSlug]: variantId,
          },
        })),

      increaseQty: (productSlug, variantId = "default") =>
        set((state) => ({
          quantities: {
            ...state.quantities,

            [productSlug]: {
              ...state.quantities[productSlug],

              [variantId]:
                (state.quantities[productSlug]?.[variantId] || 0) + 1,
            },
          },
        })),

      decreaseQty: (productSlug, variantId = "default") =>
        set((state) => {
          const currentQty = state.quantities[productSlug]?.[variantId] || 0;

          return {
            quantities: {
              ...state.quantities,

              [productSlug]: {
                ...state.quantities[productSlug],

                [variantId]: Math.max(0, currentQty - 1),
              },
            },
          };
        }),

      saveSystem: () => {
        return true;
      },

      resetBundle: () => set(initialState),
    }),
    {
      name: "bundle-builder",
    },
  ),
);
