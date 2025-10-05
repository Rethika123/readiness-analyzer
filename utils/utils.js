const getsSchema = require("../data/gets_v0_1_schema.json");
const fieldMap=require('./fieldMap')
function mapFields(invoice) {
  const mapped = {};
  const matched = [];
  const missing = [];
  const close = [];

  Object.keys(fieldMap).forEach((path) => {
    const inputKey = fieldMap[path]

    if (invoice[inputKey] !== undefined) {
      mapped[path] = invoice[inputKey];
      matched.push(path);
    } else {
      missing.push(path);
    }
  });
  return { mapped, matched, missing, close };
}
module.exports = { mapFields };
