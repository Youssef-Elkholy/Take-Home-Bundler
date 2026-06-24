// src/utils/storage.js

const STORAGE_KEY = "saved-bundle";

export const getSavedBundle = () => {
  const savedBundle = localStorage.getItem(STORAGE_KEY);

  if (!savedBundle) return null;

  try {
    return JSON.parse(savedBundle);
  } catch {
    return null;
  }
};

export const saveBundle = (bundle) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bundle));
};

export const removeSavedBundle = () => {
  localStorage.removeItem(STORAGE_KEY);
};
