require('dotenv').config();
const express = require('express');
const path = require('path');
const { google } = require('googleapis');

const app = express();
const PORT = 3000;

// HTMLを配信
app.use(express.static(path.join(__dirname, 'public')));

// Google Sheets API
const sheets = google.sheets({
  version: 'v4',
  auth: process.env.GOOGLE_API_KEY,
});

// APIエンドポイント
app.get('/api/sheet', async (req, res) => {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.SPREADSHEET_ID,
      range: '今回使用するお題!C2:C40',
    });

    res.json(response.data.values || []);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});