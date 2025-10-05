Readiness Analyzer Assignment – Fall 2025

1. Project Overview :

The Readiness Analyzer is a web application that analyzes invoice data files (JSON) to evaluate data coverage, rules compliance, and other metrics. The results are stored in a MySQL database and returned as a report JSON.

2. Features :

- Upload JSON invoice files

- Analyze data for required fields (coverage)

- Apply rules validations

- Calculate scores (data, coverage, rules, posture, overall)

- Store results in MySQL database

- Retrieve reports via API

3. Tech Stack :

- Backend: Node.js, Express

- Database: MySQL

- File Upload: Multer

- Postman collection for API testing

4. Project Structure :

readiness-analyzer/
│
├─ database/
│ └─ schema.sql <-- MySQL schema
├─ data/
│ └─ gets_v0_1_schema.json
├─ utils/
│ └─ utils.js
├─ validations/
│ └─ rules.js
├─ uploads/ <-- Uploaded files will be stored here
├─ index.js
├─ db.js
└─ README.md

5. Setup Instructions :

5a. Clone the repository
git clone <your-github-repo-url>
cd readiness-analyzer

5b. Install dependencies
npm install express multer mysql

5c. Database Setup
Run the schema.sql file to set up the database:
mysql -u <username> -p < database/schema.sql

5d. Run the Server
node index.js
Endpoints:

POST /upload → Upload JSON file

POST /analyze → Analyze uploaded file

GET / → Health check

6. API Testing :

Use Postman with postman_collection.json provided
Steps:

6a. GET / (Health Check)
- URL: http://localhost:5000/
- Method: GET
- Description: Checks if the server is running.

Response Example: "server is running in browser"

6b. POST /upload (Upload JSON File)
- URL: http://localhost:5000/upload
- Method: POST
- Body: form-data
- Key: file → Choose your JSON file to upload
- Response Example:
{
  "message": "file successfully uploaded",
  "file": "1759664850527.json"
}

6c. POST /analyze (Analyze Uploaded File)
- URL: http://localhost:5000/analyze
- Method: POST
- Body: raw → JSON
{
  "uploadId": "1759664850527.json",
  "questionaire": {
    "webhooks": true,
    "sandbox_env": true,
    "retries": false
  }
}

7. Scoring & Rules :

- Coverage: Checks if all required fields in gets_v0_1_schema.json are present
- Rules: Validates data according to rules.js
- Posture: Questionnaire input (manual)
- Overall: Weighted score

8. Sample Output :

{
"reportId": "r_1759664850527",
"scores": {
"data": 100,
"coverage": 74,
"rules": 90,
"posture": 100,
"overall": 88
},
"coverage": {
"matched": [
"invoice.id",
"invoice.issue_date",
"invoice.currency",
"invoice.total_excl_vat",
"invoice.vat_amount",
"invoice.total_incl_vat",
"seller.name",
"seller.trn",
"seller.country",
"seller.city",
"buyer.name",
"buyer.trn",
"buyer.country",
"buyer.city"
],
"close": [],
"missing": [
"lines[].sku",
"lines[].description",
"lines[].qty",
"lines[].unit_price",
"lines[].line_total"
]
},
"ruleFindings": [
{
"row": 2,
"field": "invoice.currency",
"value": "SAR",
"message": "Invalid value for invoice.currency"
}
],
"gap": [],
"meta": {
"rowsParsed": 2,
"db": "mysql"
}
}
