// Recibe las confirmaciones de la página y las guarda en esta planilla.
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const d = JSON.parse(e.postData.contents);
    if (d.web) return ok(); // campo trampa para bots
    const limpio = v => {
      v = String(v == null ? '' : v).slice(0, 500);
      return /^[=+\-@]/.test(v) ? "'" + v : v;
    };
    const asiste = { si: 'Sí', quizas: 'Tal vez', no: 'No' }[d.asiste] || '';
    hoja.appendRow([new Date(), limpio(d.nombre), asiste, Number(d.n) || 0, limpio(d.quien), limpio(d.com)]);
    return ok();
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ok();
}

function ok() {
  return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
}
