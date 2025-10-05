// validations/rules.js

// Rule functions: each key = field name, value = validator function
module.exports = {
  "invoice.id": (val) => typeof val === "string" && val.trim().length > 0,

  "invoice.issue_date": (val) => {
    // Must be a valid YYYY-MM-DD date
    return /^\d{4}-\d{2}-\d{2}$/.test(val);
  },

  "invoice.currency": (val) => ["USD", "INR", "EUR", "AED"].includes(val),

  "invoice.total_excl_vat": (val) => typeof val === "number" && val >= 0,

  "invoice.vat_amount": (val) => typeof val === "number" && val >= 0,

  "invoice.total_incl_vat": (val) => typeof val === "number" && val >= 0,

  "seller.name": (val) => typeof val === "string" && val.trim().length > 0,
  "seller.country": (val) => typeof val === "string" && val.trim().length > 0,
  "buyer.name": (val) => typeof val === "string" && val.trim().length > 0,
  "buyer.country": (val) => typeof val === "string" && val.trim().length > 0,

  "lines[].sku": (val) => typeof val === "string" && val.trim().length > 0,
  "lines[].qty": (val) => typeof val === "number" && val > 0,
  "lines[].unit_price": (val) => typeof val === "number" && val >= 0,
  "lines[].line_total": (val) => typeof val === "number" && val >= 0,
};
