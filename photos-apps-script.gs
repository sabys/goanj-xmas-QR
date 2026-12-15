/**
 * GoaNJ Christmas Ball – guest photo upload
 *
 * Receives photos sent from photos.html and saves them into one Google Drive folder.
 * Guests never sign in: the script runs as the Google account that deploys it.
 *
 * One-time setup (see PHOTOS-SETUP.md for the step-by-step):
 *   1. Project Settings → Script properties → add FOLDER_ID = the ID of the Drive folder.
 *   2. Run testSetup once (approves Drive access and checks the folder).
 *   3. Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.
 *   4. Copy the Web app URL into UPLOAD_URL at the top of photos.html.
 */

// Must match UPLOAD_KEY in photos.html. Not a password – it just stops random bots.
const UPLOAD_KEY = 'goanj-xmas-2026';

// Largest single photo accepted (photos.html shrinks them to well under 1 MB first).
const MAX_BYTES = 15 * 1024 * 1024;

const TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/heic': 'heic',
  'image/heif': 'heif',
  'image/gif': 'gif'
};

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.key !== UPLOAD_KEY) return reply_({ ok: false, error: 'Upload not allowed' });
    if (d.website) return reply_({ ok: true }); // hidden honeypot field: only bots fill it in

    const type = String(d.type || '').toLowerCase();
    const ext = TYPES[type];
    if (!ext) return reply_({ ok: false, error: 'Only photos can be uploaded' });

    const bytes = Utilities.base64Decode(String(d.data || ''));
    if (!bytes.length) return reply_({ ok: false, error: 'Empty photo' });
    if (bytes.length > MAX_BYTES) return reply_({ ok: false, error: 'Photo is too large' });

    const folder = DriveApp.getFolderById(folderId_());
    // Each photo carries a random ID from the phone. If a retry sends it again, don't save a duplicate.
    const id = String(d.id || '').replace(/[^a-z0-9]/gi, '').slice(0, 12) || Utilities.getUuid().slice(0, 8);
    if (folder.searchFiles("title contains '" + id + "' and trashed = false").hasNext()) return reply_({ ok: true });
    const who = cleanName_(d.name);
    const stamp = Utilities.formatDate(new Date(), 'America/New_York', 'yyyy-MM-dd HH.mm.ss');
    const fileName = stamp + (who ? ' ' + who : '') + ' ' + id + '.' + ext;

    const file = folder.createFile(Utilities.newBlob(bytes, type, fileName));
    if (who) file.setDescription('Shared by ' + who);
    return reply_({ ok: true });
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'Server error, please try again' });
  }
}

// Opening the Web app URL in a browser shows this – a quick "is it running?" check.
function doGet() {
  return reply_({ ok: true, status: 'GoaNJ photo upload is running' });
}

// Run this once from the editor after setting FOLDER_ID.
function testSetup() {
  const folder = DriveApp.getFolderById(folderId_());
  console.log('Photos will be saved to: ' + folder.getName() + '  ' + folder.getUrl());
}

function folderId_() {
  const id = PropertiesService.getScriptProperties().getProperty('FOLDER_ID');
  if (!id) throw new Error('FOLDER_ID is not set in Project Settings → Script properties');
  return id.trim();
}

function cleanName_(s) {
  return String(s || '').replace(/[^\p{L}\p{N} .'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40);
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
