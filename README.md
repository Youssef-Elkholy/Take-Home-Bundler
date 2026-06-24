# Frontend Bundle Builder

A React-based multi-step bundle builder that allows users to configure a security system and review their selections in real time.

## Features

* Multi-step accordion workflow
* Product variant selection
* Variant-specific quantity management
* Live review panel
* Dynamic pricing, totals, and savings calculations
* State management with Zustand
* Local persistence using Zustand Persist (localStorage)
* Responsive layout for desktop, tablet, and mobile devices
* Data-driven UI powered by JSON configuration

---

## Tech Stack

* React
* Zustand
* CSS Modules / CSS
* Vite

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd <repository-name>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

The application will be available at:

```txt
http://localhost:5173
```

---

## Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## Architecture Decisions

### State Management

Zustand was used to manage the bundle configuration because it provides a lightweight API and avoids unnecessary boilerplate while keeping state updates predictable.

### Variant Quantities

Each product variant maintains its own quantity. The quantity stepper is bound to the currently selected variant, while all selected variants remain visible in the review panel as separate line items.

### Derived Data

Bundle summary data such as:

* Selected product counts
* Review items
* Totals
* Savings

are generated through a dedicated `useBundleSummary` hook rather than being stored directly in the global state.

### Persistence

The application uses Zustand Persist middleware to save the user's bundle configuration in localStorage. When the user returns or refreshes the page, their configuration is restored automatically.

---

## Tradeoffs

* Product data is stored locally in JSON rather than being served from an API.
* Pricing calculations are performed client-side.
* Checkout functionality is intentionally mocked because the focus of the exercise is the bundle-building experience.

---

## Future Improvements

* Add unit and integration tests.
* Add animation for accordion transitions.
* Improve accessibility with additional keyboard interactions and ARIA attributes.
* Connect product data to a backend service.
* Add toast notifications for bundle save actions.

---

## Notes

* The application uses Zustand Persist middleware to store the user's bundle configuration in localStorage. The "Save my system for later" action confirms the save operation and the bundle is automatically restored on future visits.

* The implementation focuses on creating a scalable, data-driven architecture that keeps business logic separated from presentation components while maintaining synchronization between product cards and the review panel.
