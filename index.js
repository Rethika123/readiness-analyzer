const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const db = require("./db");
const { mapFields } = require("./utils/utils");
const rules = require("./validations/rules");
const getsSchema = require("./data/gets_v0_1_schema.json");

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

app.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }
  res.json({
    message: "file successfully uploaded",
    file: req.file.filename,
  });
});

app.post("/analyze", async (req, res) => {
  const { uploadId, questionaire } = req.body;
  const filePath = `uploads/${uploadId}`;

  if (!fs.existsSync(filePath)) {
    return res.status(400).json({ message: "Uploaded file not found" });
  }

  const rawdata = fs.readFileSync(filePath);
  const invoices = JSON.parse(rawdata);

  let totalRows = invoices.length;
  let coverageMatched = [];
  let coverageMissing = [];
  let ruleFindings = [];

  invoices.forEach((invoice, rowIndex) => {
    const { mapped, matched, missing } = mapFields(invoice);

    coverageMatched.push(...matched);
    coverageMissing.push(...missing);

    Object.keys(rules).forEach((field) => {
      if (mapped[field] !== undefined) {
        const isValid = rules[field](mapped[field]);
        if (!isValid) {
          ruleFindings.push({
            row: rowIndex + 1,
            field,
            value: mapped[field],
            message: `Invalid value for ${field}`,
          });
        }
      }
    });
  });

  coverageMatched = [...new Set(coverageMatched)];
  coverageMissing = [...new Set(coverageMissing)];

  const dataScore = 100; // always 100
  const coverageScore = Math.round(
    (coverageMatched.length / getsSchema.fields.length) * 100
  );
  const rulesScore = Math.max(0, 100 - ruleFindings.length * 10);
  const postureScore = 100;

  const overall = Math.round(
    dataScore * 0.25 +
      coverageScore * 0.35 +
      rulesScore * 0.3 +
      postureScore * 0.1
  );

  const report = {
    reportId: `r_${Date.now()}`,
    scores: {
      data: dataScore,
      coverage: coverageScore,
      rules: rulesScore,
      posture: postureScore,
      overall,
    },
    coverage: {
      matched: coverageMatched,
      close: [],
      missing: coverageMissing,
    },
    ruleFindings,
    gap: [],
    meta: { rowsParsed: totalRows, db: "mysql", questionaire },
  };

  db.query(
    "INSERT INTO reports(report_id, upload_id, report_json) VALUES (?,?,?)",
    [report.reportId, uploadId, JSON.stringify(report)],
    (err) => {
      if (err) return res.status(500).json({ message: "DB error", error: err });
      res.json(report);
    }
  );
});

app.get("/", (req, res) => {
  res.send("server is running in browser");
  console.log("Running");
});

app.listen(PORT, () => {
  console.log(`Server running at https://localhost:${PORT}`);
});
