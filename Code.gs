/** Google Apps Script backend for Everyday Fixes. Deploy as a Web App. */
const SPREADSHEET_ID = "PASTE_GOOGLE_SHEET_ID_HERE";
function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    if (!payload.participantId || !payload.answers || !payload.completedAt) throw new Error("Missing required fields");
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const participants = getOrCreateSheet_(ss, "Participants", ["participant_id","study_version","started_at","completed_at","arm","segment","age_group","occupation","occupation_detail","adhesive_user","fevibond_awareness","consent","guardian_consent"]);
    const responses = getOrCreateSheet_(ss, "Responses", ["participant_id","arm","segment","question_id","response_value","submitted_at"]);
    const events = getOrCreateSheet_(ss, "Game Events", ["participant_id","event_type","details_json","event_at"]);
    const a = payload.answers;
    participants.appendRow([payload.participantId,payload.studyVersion,payload.startedAt,payload.completedAt,payload.arm,payload.segment,a.D01||"",a.D02||"",a.D03||"",a.U01||"",a.B02||"",a.consent||false,a.guardianConsent||false]);
    Object.keys(a).forEach(key => {
      if (["participantId","consent","guardianConsent","researchArm","segment","occupationStratum"].includes(key)) return;
      responses.appendRow([payload.participantId,payload.arm,payload.segment,key,JSON.stringify(a[key]),payload.completedAt]);
    });
    (payload.events||[]).forEach(ev => events.appendRow([payload.participantId,ev.type,JSON.stringify(ev.details||{}),ev.at]));
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}
function getOrCreateSheet_(ss,name,headers){let sh=ss.getSheetByName(name);if(!sh)sh=ss.insertSheet(name);if(sh.getLastRow()===0)sh.appendRow(headers);return sh;}
