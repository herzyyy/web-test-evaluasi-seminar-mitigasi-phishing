const SPREADSHEET_ID = "1Z8kBhU1JbcHIvx3Oai6ZTpzvgRgLZOsucn6VlPj8b44";
const SHEET_NAME = "Log_Mentah";

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("Request body kosong.");
    }

    const data = JSON.parse(e.postData.contents);
    validateResult(data);

    lock.waitLock(10000);
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      throw new Error('Tab "' + SHEET_NAME + '" tidak ditemukan.');
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "waktu_kirim",
        "kode_peserta",
        "nama_lengkap",
        "kelas",
        "jenis_tes",
        "skor",
        "jawaban_benar"
      ]);
    }

    sheet.appendRow([
      new Date(),
      data.kode_peserta,
      data.nama_lengkap,
      data.kelas,
      data.jenis_tes,
      data.skor,
      data.jawaban_benar + "/10"
    ]);

    return jsonResponse({ status: "success", message: "Data tersimpan." });
  } catch (error) {
    console.error("Gagal menyimpan hasil evaluasi: " + (error.stack || error.message || error));
    return jsonResponse({ status: "error", message: String(error.message || error) });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function validateResult(data) {
  if (!data || typeof data !== "object") {
    throw new Error("Format data tidak valid.");
  }

  ["kode_peserta", "nama_lengkap", "kelas"].forEach(function (field) {
    if (typeof data[field] !== "string" || !data[field].trim()) {
      throw new Error("Data wajib tidak valid: " + field);
    }
  });

  if (data.jenis_tes !== "pretest" && data.jenis_tes !== "posttest") {
    throw new Error("Jenis tes tidak valid.");
  }
  if (!Number.isInteger(data.jawaban_benar) || data.jawaban_benar < 0 || data.jawaban_benar > 10) {
    throw new Error("Jumlah jawaban benar harus berupa bilangan 0 sampai 10.");
  }
  if (data.skor !== data.jawaban_benar * 10) {
    throw new Error("Skor tidak sesuai dengan jumlah jawaban benar.");
  }
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
