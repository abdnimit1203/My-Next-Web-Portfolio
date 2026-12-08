// Single source of truth for project categories (keep in sync with
// portfolio-api/src/models/Project.ts `PROJECT_CATEGORIES`).
export const PROJECT_CATEGORIES = [
  { value: "websites", label: "Business websites & landing pages", short: "Websites" },
  { value: "booking-dashboards", label: "Booking & admin dashboards", short: "Booking & Dashboards" },
  { value: "ecommerce", label: "E-commerce", short: "E-commerce" },
  { value: "web-apps", label: "Full-stack web apps", short: "Web Apps" },
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]["value"];
