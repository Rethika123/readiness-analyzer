// fieldMap.js
const fieldMap = {
  "invoice.id": "inv_id",
  "invoice.issue_date": "date",
  "invoice.currency": "currency",
  "invoice.total_excl_vat": "total_excl_vat",
  "invoice.vat_amount": "vat_amount",
  "invoice.total_incl_vat": "total_incl_vat",
  "seller.name": "seller_name",
  "seller.trn": "seller_trn",
  "seller.country": "seller_country",
  "seller.city": "seller_city",
  "buyer.name": "buyer_name",
  "buyer.trn": "buyer_trn",
  "buyer.country": "buyer_country",
  "buyer.city": "buyer_city",
  "lines[].sku": "lineSku",
  "lines[].description": "lineDescription",
  "lines[].qty": "lineQty",
  "lines[].unit_price": "linePrice",
  "lines[].line_total": "lineTotal"
};

module.exports = fieldMap;
