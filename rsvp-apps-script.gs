/**
 * Wedding RSVP collector — Google Apps Script
 * -------------------------------------------
 * 1. Create a Google Sheet, name the first tab "RSVPs".
 * 2. In the Sheet: Extensions → Apps Script, delete any starter code,
 *    and paste this whole file in.
 * 3. Click Deploy → New deployment → type: "Web app".
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy the Web app URL it gives you and paste it into RSVP_SCRIPT_URL
 *    in the HTML file's <script> section.
 * 5. Re-deploy (Deploy → Manage deployments → edit → New version) any
 *    time you change this script.
 */

const SHEET_NAME = "RSVPs";

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME)
      || SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME);

    // Add header row once, if the sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Name", "Email", "Attending", "Meal Preference", "Message"]);
    }

    const params = e.parameter;

    sheet.appendRow([
      params.timestamp || new Date().toISOString(),
      params.name || "",
      params.email || "",
      params.attending || "",
      params.meal || "",
      params.message || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: lets you sanity-check the deployment by visiting the URL directly
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ result: "RSVP endpoint is live" }))
    .setMimeType(ContentService.MimeType.JSON);
}
