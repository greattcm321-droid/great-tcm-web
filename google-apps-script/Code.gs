/**
 * Great TCM Clinic (杞子中醫診所) — Google Sheets Patient Review Backend
 *
 * Columns (Row 1 Header):
 * A: Timestamp
 * B: Approved (Checkbox — defaults to FALSE; staff ticks TRUE to publish on /reviews)
 * C: PublicAlias
 * D: Rating
 * E: Doctor
 * F: Specialty
 * G: Content
 * H: VerifiedGoogleEmail (PRIVATE — never returned by doGet)
 * I: GoogleName (PRIVATE — never returned by doGet)
 */

var SHEET_NAME = 'Reviews';
var CLINIC_NOTIFY_EMAIL = 'great.tcm321@gmail.com';
var HEADERS = [
  'Timestamp',
  'Approved',
  'PublicAlias',
  'Rating',
  'Doctor',
  'Specialty',
  'Content',
  'VerifiedGoogleEmail',
  'GoogleName',
];

function getOrCreateSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function verifyGoogleIdToken_(idToken) {
  if (!idToken || typeof idToken !== 'string') {
    throw new Error('Missing Google ID token.');
  }

  var url =
    'https://oauth2.googleapis.com/tokeninfo?id_token=' +
    encodeURIComponent(idToken);
  var res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) {
    throw new Error('Invalid or expired Google sign-in token.');
  }

  var info = JSON.parse(res.getContentText());
  var expectedClientId = PropertiesService.getScriptProperties().getProperty(
    'GOOGLE_CLIENT_ID'
  );
  if (expectedClientId && info.aud !== expectedClientId.trim()) {
    throw new Error('Token audience mismatch.');
  }
  if (info.email_verified !== 'true' && info.email_verified !== true) {
    throw new Error('Google email is not verified.');
  }

  return {
    email: String(info.email || ''),
    name: String(info.name || ''),
  };
}

/**
 * POST /exec
 * Accepts JSON body sent as text/plain;charset=utf-8 to avoid CORS preflight.
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: 'Empty request body.' });
    }

    var payload = JSON.parse(e.postData.contents);
    var googleUser = verifyGoogleIdToken_(payload.idToken);

    var publicAlias = String(payload.publicAlias || '').trim().slice(0, 80);
    var content = String(payload.content || '').trim().slice(0, 3000);
    var doctorName = String(payload.doctorName || '杞子中醫診所').trim().slice(0, 120);
    var specialtyName = String(payload.specialtyName || '中醫調理').trim().slice(0, 120);
    var ratingNum = Number(payload.rating);
    var rating =
      isFinite(ratingNum) && ratingNum >= 1 && ratingNum <= 5
        ? Math.round(ratingNum)
        : 5;

    if (!publicAlias || content.length < 2) {
      return jsonResponse_({ ok: false, error: 'Missing required review fields.' });
    }

    var sheet = getOrCreateSheet_();
    var now = new Date();
    sheet.appendRow([
      now,
      false,
      publicAlias,
      rating,
      doctorName,
      specialtyName,
      content,
      googleUser.email,
      googleUser.name,
    ]);

    // Ensure column B on the newly appended row renders as an interactive Checkbox
    var lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 2).insertCheckboxes();

    try {
      var sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
      MailApp.sendEmail({
        to: CLINIC_NOTIFY_EMAIL,
        subject:
          '【杞子中醫新評價待審核】' + rating + '★ — ' + publicAlias + ' (' + doctorName + ')',
        body:
          '診所收到一則新的患者實名驗證回饋（預設為未公開，請審核後勾選 Approved 欄位即可發布至網站）：\n\n' +
          '公開稱呼：' + publicAlias + '\n' +
          '評分：' + rating + ' / 5\n' +
          '主診醫師：' + doctorName + '\n' +
          '分科項目：' + specialtyName + '\n' +
          '驗證電郵（僅供內部參考，不會公開）：' + googleUser.email + ' (' + googleUser.name + ')\n\n' +
          '評價內容：\n' + content + '\n\n' +
          '前往 Google Sheet 審核勾選：\n' + sheetUrl,
      });
    } catch (mailErr) {
      Logger.log('Notification email error: ' + mailErr);
    }

    return jsonResponse_({ ok: true });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : 'Server error',
    });
  }
}

/**
 * GET /exec
 * Returns ONLY rows where Approved === true, strictly stripping private email & Google name.
 */
function doGet() {
  try {
    var sheet = getOrCreateSheet_();
    var values = sheet.getDataRange().getValues();
    if (values.length <= 1) {
      return jsonResponse_({ ok: true, reviews: [] });
    }

    var approvedReviews = [];
    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      var isApproved =
        row[1] === true || String(row[1]).toUpperCase() === 'TRUE';
      if (!isApproved) continue;

      var ts = row[0] instanceof Date
        ? Utilities.formatDate(row[0], 'Asia/Hong_Kong', 'yyyy-MM-dd')
        : String(row[0] || '');

      approvedReviews.push({
        id: 'sheet-row-' + (i + 1),
        timestamp: ts,
        publicAlias: String(row[2] || '匿名患者'),
        rating: Number(row[3]) || 5,
        doctor: String(row[4] || ''),
        specialty: String(row[5] || ''),
        content: String(row[6] || ''),
      });
    }

    // Newest approved reviews first
    approvedReviews.reverse();

    return jsonResponse_({ ok: true, reviews: approvedReviews });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      reviews: [],
      error: err && err.message ? err.message : 'Read error',
    });
  }
}
