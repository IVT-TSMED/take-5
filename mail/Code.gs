// Take 5 mail script.
// Runs as ivt.take5@gmail.com and emails each completed Take 5, with its PDF, to the inbox below.
// The inbox is fixed here so the web app link cannot be used to email anyone else.
var TAKE5_INBOX = 'take5@invitro.com.au';
var MAX_PDF_CHARS = 8 * 1024 * 1024;

// Opening the web app link in a browser shows this, which confirms the deployment is live.
function doGet() {
  return ContentService.createTextOutput('Take 5 mail is running.');
}

function doPost(e) {
  try {
    var data = JSON.parse(e && e.postData && e.postData.contents ? e.postData.contents : '{}');
    var subject = String(data.subject || '').replace(/[\r\n]+/g, ' ').slice(0, 250);
    var body = String(data.body || '').slice(0, 20000);
    var pdf = String(data.pdf || '');
    if (!subject || !body || !pdf) return reply(false, 'The Take 5 report was incomplete.');
    if (pdf.length > MAX_PDF_CHARS) return reply(false, 'The Take 5 PDF is too large to email.');
    var bytes = Utilities.base64Decode(pdf);
    // Every PDF starts with "%PDF".
    if (bytes.length < 4 || bytes[0] !== 0x25 || bytes[1] !== 0x50 || bytes[2] !== 0x44 || bytes[3] !== 0x46) {
      return reply(false, 'The Take 5 report was not a PDF.');
    }
    MailApp.sendEmail(TAKE5_INBOX, subject, body, {
      name: 'Take 5',
      attachments: [Utilities.newBlob(bytes, 'application/pdf', pdfName(data.pdfName))]
    });
    return reply(true, '');
  } catch (err) {
    return reply(false, String(err && err.message ? err.message : err));
  }
}

function pdfName(value) {
  var name = String(value || '').replace(/[^A-Za-z0-9_.-]+/g, '_').slice(0, 100);
  if (!name) name = 'Take5';
  return /\.pdf$/i.test(name) ? name : name + '.pdf';
}

function reply(ok, error) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: ok === true, error: error || '' }))
    .setMimeType(ContentService.MimeType.JSON);
}
