/**
 * GoaNJ Christmas Ball – anonymous feedback
 *
 * Receives answers from the feedback card in index.html and adds them as rows
 * to the Google Sheet this script belongs to. Guests never sign in.
 *
 * Anonymous by design: no name, email, phone or device details are ever
 * received or stored. Only the DATE is kept (not the time), so a response
 * can't be matched to who left when.
 *
 * Setup: see FEEDBACK-SETUP.md. In short: create a Google Sheet →
 * Extensions → Apps Script → paste this → run setup → deploy as a web app.
 */

// Must match FEEDBACK_KEY in index.html. Not a password – it just stops random bots.
const FEEDBACK_KEY = 'goanj-xmas-feedback';

const ASPECTS = ['Food', 'Drinks', 'Music & dancing', 'Venue'];
const CHOICES = ['Loved it', 'It was OK', 'Needs work'];
const AGAIN = ['Definitely', 'Maybe', 'Probably not'];
const HEADERS = ['Date', 'Stars (1–5)'].concat(ASPECTS, ['Next year', 'Comment']);

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.key !== FEEDBACK_KEY) return reply_({ ok: false, error: 'Not allowed' });
    if (d.website) return reply_({ ok: true }); // hidden honeypot field: only bots fill it in

    const stars = Number(d.stars);
    if (!(stars >= 1 && stars <= 5 && Math.floor(stars) === stars)) {
      return reply_({ ok: false, error: 'Please choose a star rating' });
    }
    const ratings = d.ratings || {};
    const pick = (value, allowed) => (allowed.indexOf(value) >= 0 ? value : '');
    const comment = String(d.comment || '').replace(/\s+$/, '').slice(0, 2000);

    const row = [Utilities.formatDate(new Date(), 'America/New_York', 'yyyy-MM-dd'), stars]
      .concat(ASPECTS.map(a => pick(ratings[a], CHOICES)))
      .concat([pick(d.again, AGAIN), plainText_(comment)]);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      responses_().appendRow(row);
    } finally {
      lock.releaseLock();
    }
    return reply_({ ok: true });
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'Server error, please try again' });
  }
}

// Opening the Web app URL in a browser shows this – a quick "is it running?" check.
function doGet() {
  return reply_({ ok: true, status: 'GoaNJ feedback is running' });
}

// Run once from the editor: approves access and builds the Responses and Summary tabs.
function setup() {
  responses_();
  buildSummary_();
  console.log('Ready: ' + SpreadsheetApp.getActive().getUrl());
}

function responses_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName('Responses');
  if (!sh) {
    sh = ss.getSheets()[0];
    sh.setName('Responses');
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sh.setColumnWidth(HEADERS.length, 420);
    sh.getRange('H:H').setWrap(true);
  }
  return sh;
}

function buildSummary_() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('Summary') || ss.insertSheet('Summary');
  sh.clear();
  const rows = [
    ['GoaNJ Christmas Ball – feedback summary', '', '', ''],
    ['Responses', '=COUNTA(Responses!B2:B)', '', ''],
    ['Average stars', '=IFERROR(ROUND(AVERAGE(Responses!B2:B),1),"–")', '', ''],
    ['', '', '', ''],
    [''].concat(CHOICES)
  ];
  ASPECTS.forEach((a, i) => {
    const col = String.fromCharCode(67 + i); // C, D, E, F
    rows.push([a].concat(CHOICES.map(c => '=COUNTIF(Responses!' + col + '2:' + col + ',"' + c + '")')));
  });
  rows.push(['', '', '', '']);
  rows.push(['Join us next year?'].concat(AGAIN));
  rows.push([''].concat(AGAIN.map(c => '=COUNTIF(Responses!G2:G,"' + c + '")')));
  sh.getRange(1, 1, rows.length, 4).setValues(rows);
  sh.getRange('A1').setFontWeight('bold').setFontSize(14);
  sh.getRange('A2:A3').setFontWeight('bold');
  sh.getRange('A5:D5').setFontWeight('bold');
  sh.getRange('A' + (rows.length - 1)).setFontWeight('bold');
  sh.setColumnWidth(1, 200);
}

// Stop a comment that starts with = + - @ from being read as a spreadsheet formula.
function plainText_(s) {
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
