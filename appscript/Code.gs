/** SK Sungai Tiram — v1.1. Folder dan fail kekal Restricted. */
const FOLDER_ID_ = '17nI4BQdj0Zc5JPPjo6GopwiFssaUxXgU';
const MAX_BYTES_ = 8 * 1024 * 1024;

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Portal')
    .setTitle('SEMAKAN PENTAKSIRAN MURID | SK Sungai Tiram')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function normalizeId_(value) {
  return String(value || '').trim().replace(/[\s-]/g, '').toUpperCase();
}
function validId_(id) {
  return /^\d{12}$/.test(id) || /^(?=.*[A-Z])(?=.*\d)[A-Z0-9]{5,20}$/.test(id);
}

/** Satu-satunya fungsi carian awam. Tiada senarai fail atau ID Drive dihantar. */
function searchSlip(rawId) {
  if (typeof rawId !== 'string' || rawId.length > 64) {
    return {ok:false, message:'Masukkan nombor KP 12 digit atau ID murid yang sah.'};
  }
  const id = normalizeId_(rawId);
  if (!validId_(id)) return {ok:false, message:'Masukkan nombor KP 12 digit atau ID murid yang sah.'};
  try {
    const files = DriveApp.getFolderById(FOLDER_ID_).getFiles();
    let match = null;
    let count = 0;
    const start = Date.now();
    // Semak seluruh folder untuk mengelakkan slip salah apabila nama berganda.
    while (files.hasNext()) {
      if (++count > 10000 || Date.now() - start > 45000) {
        return {ok:false, message:'Carian mengambil masa terlalu lama. Sila hubungi pihak sekolah.'};
      }
      const file = files.next();
      if (file.isTrashed()) continue;
      const stem = file.getName().replace(/\.(pdf|png|jpe?g)$/i, '');
      if (normalizeId_(stem) !== id) continue;
      if (match) return {ok:false, message:'Terdapat lebih daripada satu slip untuk ID ini. Sila hubungi pihak sekolah.'};
      match = file;
    }
    if (!match) return {ok:false, message:'Slip belum ditemui. Semak nombor pengenalan atau hubungi pihak sekolah.'};
    const mime = match.getMimeType();
    const extensions = {'application/pdf':'pdf', 'image/png':'png', 'image/jpeg':'jpg'};
    if (!extensions[mime]) return {ok:false, message:'Format slip belum disokong. Sila hubungi pihak sekolah.'};
    if (match.getSize() > MAX_BYTES_) return {ok:false, message:'Fail slip melebihi 8 MB. Sila hubungi pihak sekolah.'};
    const bytes = match.getBlob().getBytes();
    if (bytes.length > MAX_BYTES_) return {ok:false, message:'Fail slip melebihi 8 MB. Sila hubungi pihak sekolah.'};
    return {ok:true, mime:mime, filename:'Slip-Pencapaian.' + extensions[mime], data:Utilities.base64Encode(bytes)};
  } catch (error) {
    // Jangan hantar butiran Drive, ID murid atau mesej dalaman kepada pelawat.
    return {ok:false, message:'Slip tidak dapat dicapai buat masa ini. Sila cuba semula atau hubungi pihak sekolah.'};
  }
}
