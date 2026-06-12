/**
 * Live Dynasty Dealer values in Google Sheets.
 * Extensions -> Apps Script -> paste -> run importDynastyValues.
 * Free API, no key. Attribution: keep the dynastydealer.com link cell visible.
 */
function importDynastyValues() {
  const res = UrlFetchApp.fetch('https://www.dynastydealer.com/api/player-values');
  const { players } = JSON.parse(res.getContentText());

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.clearContents();
  sheet.appendRow(['Name', 'Pos', 'Team', 'Value', 'Age', 'Updated']);
  const rows = players.map(p => [p.name, p.position, p.team, p.current_value, p.age, p.updated_at]);
  sheet.getRange(2, 1, rows.length, 6).setValues(rows);
  sheet.appendRow(['Values by Dynasty Dealer — https://www.dynastydealer.com']);
}
