/**
 * MIT 製造業出海實戰｜Google Sheets 報名資料接收程式
 * 部署方式：Deploy > New deployment > Web app
 * Execute as: Me
 * Who has access: Anyone
 */
function doGet() {
  return ContentService.createTextOutput("MIT 活動報名接收服務已啟用。");
}
function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("SPREADSHEET_ID");
  if (!id) {
    const ss = SpreadsheetApp.create("12-09 MIT製造業出海實戰｜報名名單");
    id = ss.getId();
    props.setProperty("SPREADSHEET_ID", id);
    const sheet = ss.getActiveSheet();
    sheet.setName("報名名單");
    sheet.appendRow(["提交時間","姓名","公司名稱","職稱","聯絡電話","Email","公司官網","主要產品／產業類別","目前外銷狀況","想了解的內容／詢問講師的問題"]);
  }
  const sheet = SpreadsheetApp.openById(id).getSheetByName("報名名單");
  const p = (e && e.parameter) ? e.parameter : {};
  sheet.appendRow([
    new Date(), p.name || "", p.company || "", p.title || "", p.phone || "",
    p.email || "", p.website || "", p.industry || "", p.export || "", p.question || ""
  ]);
  return ContentService.createTextOutput("OK");
}