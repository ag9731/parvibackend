const { google } = require("googleapis");
const path = require("path");
require("dotenv").config({ path: "./config/config.env" });

// const auth = new google.auth.GoogleAuth({
//   keyFile: path.join(
//     __dirname,
//     "../config/my-portfolio-1706253039140-f1d627b07cf5.json",
//   ),
//   scopes: ["https://www.googleapis.com/auth/spreadsheets"],
// });

const auth = new google.auth.JWT(
  process.env.client_email, // 👈 matches Railway variable name
  null,
  process.env.private_key.replace(/\\n/g, "\n"), // 👈 important
  ["https://www.googleapis.com/auth/spreadsheets"],
);

const SHEET_ID = "1AeuC8TM9nchYrEGeV7MNF02wg25h4y4Otd1BojB8x6M";

async function appendToSheet(data) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: "Sheet1!A:F",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [data],
    },
  });
}

module.exports = appendToSheet;
