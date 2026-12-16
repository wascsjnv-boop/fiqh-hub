/**
 * سكربت تجميع نتائج الطلاب — منصة كن محمديا
 * الصقه في Google Apps Script المرتبط بجدول Google Sheets (Extensions > Apps Script).
 */

// ⚠️ ضع هنا نفس كلمة سر المعلم التي تدخل بها المنصة
const TEACHER_PASSWORD = 'Kon-Mohamady-26';

const SHEET_NAME = 'النتائج';
const HEADERS = ['الوقت', 'معرّف الاختبار', 'الاختبار', 'الطالب', 'الدرجة', 'من', 'النسبة', 'صحيحة', 'عدد الأسئلة', 'تسليم تلقائي'];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

// يمنع تحويل نص الطالب إلى معادلة داخل الجدول
function safeText_(v, max) {
  let t = String(v == null ? '' : v).slice(0, max);
  if (/^[=+\-@]/.test(t)) t = "'" + t;
  return t;
}

function num_(v) {
  const n = Number(v);
  return isFinite(n) ? n : 0;
}

// استقبال نتيجة طالب
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    getSheet_().appendRow([
      new Date(),
      safeText_(d.examId, 40),
      safeText_(d.examTitle, 200),
      safeText_(d.name, 100),
      num_(d.score),
      num_(d.total),
      num_(d.percentage),
      num_(d.correct),
      num_(d.count),
      d.auto ? 'نعم' : 'لا'
    ]);
    lock.releaseLock();
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error');
  }
}

// عرض النتائج للمعلم فقط (يتطلب كلمة السر)
function doGet(e) {
  const out = ContentService.createTextOutput().setMimeType(ContentService.MimeType.JSON);
  if (!e || !e.parameter || e.parameter.key !== TEACHER_PASSWORD) {
    return out.setContent(JSON.stringify({ error: 'unauthorized' }));
  }
  const values = getSheet_().getDataRange().getValues();
  const rows = values.slice(1).map(function (r) {
    return {
      time: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
      examId: String(r[1]),
      title: String(r[2]),
      name: String(r[3]).replace(/^'/, ''),
      score: r[4],
      total: r[5],
      percentage: r[6],
      correct: r[7],
      count: r[8],
      auto: r[9]
    };
  });
  return out.setContent(JSON.stringify({ rows: rows }));
}
