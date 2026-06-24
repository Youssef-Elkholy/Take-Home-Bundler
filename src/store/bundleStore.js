// src/store/bundleStore.js

import { create } from "zustand";
import { getSavedBundle, saveBundle } from "../utils/storage";

const defaultBundle = {
  activeStep: "cameras",

  selectedVariants: {
    "Wyze-Cam-v4": "white",
    "Wyze-Cam-Pan-v3": "white",
  },

  quantities: {
    "Wyze-Cam-v4": {
      white: 1,
    },

    "Wyze-Cam-Pan-v3": {
      white: 2,
    },

    "Wyze-Sense-Motion-Sensor": {
      default: 2,
    },

    "Wyze-Sense-Hub-(Required)": {
      default: 1,
    },

    "Wyze-MicroSD-Card(256GB)": {
      default: 2,
    },

    "Cam-Unlimited-Plan": {
      default: 1,
    },
  },
};

const initialState = getSavedBundle() || defaultBundle;

export const useBundleStore = create((set, get) => ({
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

          [variantId]: (state.quantities[productSlug]?.[variantId] || 0) + 1,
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
    const state = get();

    saveBundle({
      activeStep: state.activeStep,

      quantities: state.quantities,

      selectedVariants: state.selectedVariants,
    });
  },

  resetBundle: () => set(defaultBundle),
}));
