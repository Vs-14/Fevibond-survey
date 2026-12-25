/** One row per respondent, one column per question. Updated as they progress. */
const SPREADSHEET_ID = "PASTE_GOOGLE_SHEET_ID_HERE";
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const p = JSON.parse(e.postData.contents);
    if (!p.participantId || !p.answers) throw new Error("Missing fields");
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sh = ss.getSheetByName("Data_v6") || ss.insertSheet("Data_v6");
    const row = {};
    ["participantId","seq","studyVersion","role","status","lastQuestion","segment","packShown","reducedMotion","startedAt","updatedAt"].forEach(k => row[k] = p[k]);
    Object.keys(p.answers).forEach(k => row[k] = [].concat(p.answers[k]).join(" | "));
    row.replays_json = JSON.stringify(p.replays || {});
    row.ms_json = JSON.stringify(p.ms); row.orders_json = JSON.stringify(p.orders);
    const headers = sh.getLastRow() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    Object.keys(row).forEach(k => { if (headers.indexOf(k) < 0) headers.push(k); });
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
    const ids = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(r => r[0]);
    let n = ids.indexOf(p.participantId) + 1;
    if (n && Number(sh.getRange(n, 2).getValue()) >= p.seq) return reply({ ok: true });
    if (!n) n = sh.getLastRow() + 1;
    // Leading apostrophe stops typed text being run as a formula.
    sh.getRange(n, 1, 1, headers.length).setValues([headers.map(h => {
      const v = row[h] === undefined ? "" : row[h];
      return typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v;
    })]);
    return reply({ ok: true });
  } catch (err) { return reply({ ok: false, error: String(err) }); }
  finally { lock.releaseLock(); }
}
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
