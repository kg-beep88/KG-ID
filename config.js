// config.js
window.APP_CONFIG = {
  CLIENT_ID: "695871721774-1e7q94tl17ekbquihm3f5uq37r8k5hu8.apps.googleusercontent.com",
  DEFAULT_FILTER: "#KGID",               // new-system tag; old #KG records are intentionally ignored
  DEFAULT_DURATION_MIN: 120,
  CALENDAR_ID: "primary",              // calendar you schedule jobs into
  BILLING_CALENDAR_ID: "",            // disabled in this clean KG ID system; add a valid calendar ID later only if needed

  // OPTIONAL security gate for billing.html
  // If set, only this Google account email can use the billing page.
  // Others can open billing.html, but they will be blocked from loading your data.
  BILLING_ALLOWED_EMAIL: "kgchesterlee@gmail.com"
};
