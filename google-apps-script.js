/**
 * Madar Download counters
 * 1) Open https://script.google.com/ and create a new project.
 * 2) Paste this code and deploy as a Web app:
 *    Execute as: Me
 *    Who has access: Anyone
 * 3) Copy the Web app URL into index.html as COUNTER_API_URL.
 */
function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) || "stats";
  var callback = (e && e.parameter && e.parameter.callback) || "";
  var props = PropertiesService.getScriptProperties();
  var lock = LockService.getScriptLock();
  var result;

  if (action === "visit" || action === "download") {
    lock.waitLock(10000);
    try {
      var key = action === "visit" ? "visits" : "downloads";
      var current = Number(props.getProperty(key) || "0");
      current += 1;
      props.setProperty(key, String(current));
    } finally {
      lock.releaseLock();
    }
  } else if (action !== "stats") {
    return output_({ error: "Unknown action" }, callback);
  }

  result = {
    visits: Number(props.getProperty("visits") || "0"),
    downloads: Number(props.getProperty("downloads") || "0")
  };
  return output_(result, callback);
}

function output_(data, callback) {
  var json = JSON.stringify(data);
  if (callback && /^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput(callback + "(" + json + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}
