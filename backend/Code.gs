const SHEET_NAME = "Listings";
const HEADERS = ["id","createdAt","status","name","phone","city","type","size","price","description","language"];
function doGet(e) {
  const action = e && e.parameter && e.parameter.action;
  if (action === "health") return json_({ok:true,service:"Makhzen API"});
  return json_({ok:true,message:"Makhzen API is running. Use POST for requests."});
}
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    if (body.action === "submitListing") return json_(submitListing_(body));
    if (body.action === "getListings") return json_(getListings_());
    if (body.action === "adminList") return json_(adminList_(body));
    if (body.action === "reviewListing") return json_(reviewListing_(body));
    return json_({ok:false,error:"Unknown action"});
  } catch (err) {
    return json_({ok:false,error:String(err.message || err)});
  }
}
function sheet_() {
  const id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
  if (!id) throw new Error("Set SHEET_ID in Script Properties");
  const ss = SpreadsheetApp.openById(id);
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
  return sh;
}
function submitListing_(d) {
  const required = ["name","phone","city","type","size","price"];
  required.forEach(k => { if (d[k] === undefined || String(d[k]).trim() === "") throw new Error("Missing field: "+k); });
  if (!/^\+?[0-9\s()-]{8,20}$/.test(String(d.phone))) throw new Error("Invalid phone");
  if (Number(d.size) < 1 || Number(d.price) < 0) throw new Error("Invalid size or price");
  const sh = sheet_(), id = Utilities.getUuid();
  sh.appendRow([id,new Date(),"pending",String(d.name).slice(0,80),String(d.phone).slice(0,30),String(d.city).slice(0,60),String(d.type).slice(0,40),Number(d.size),Number(d.price),String(d.description||"").slice(0,500),String(d.language||"fr")]);
  return {ok:true,id:id,status:"pending"};
}
function getListings_() {
  const sh = sheet_(), rows = sh.getDataRange().getValues();
  if (rows.length < 2) return {ok:true,listings:[]};
  const listings = rows.slice(1).filter(r=>r[2]==="approved").map(r=>({id:r[0],createdAt:r[1] instanceof Date?r[1].toISOString():r[1],city:r[5],type:r[6],size:r[7],price:r[8],description:r[9],title:r[6]+" · "+r[5]}));
  return {ok:true,listings:listings};
}
function adminList_(d) {
  requireAdmin_(d.token);
  const rows=sheet_().getDataRange().getValues();
  return {ok:true,listings:rows.slice(1).map(r=>({id:r[0],createdAt:r[1],status:r[2],name:r[3],phone:r[4],city:r[5],type:r[6],size:r[7],price:r[8],description:r[9]}))};
}
function reviewListing_(d) {
  requireAdmin_(d.token);
  if (!["approved","rejected","pending"].includes(d.status)) throw new Error("Invalid status");
  const sh=sheet_(), rows=sh.getDataRange().getValues();
  for(let i=1;i<rows.length;i++){if(rows[i][0]===d.id){sh.getRange(i+1,3).setValue(d.status);return {ok:true}}}
  throw new Error("Listing not found");
}
function requireAdmin_(token) {
  const expected=PropertiesService.getScriptProperties().getProperty("ADMIN_TOKEN");
  if(!expected || !token || token!==expected) throw new Error("Unauthorized");
}
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
/* Run once from the Apps Script editor to create the private spreadsheet. */
function setupMakhzen() {
  const ss=SpreadsheetApp.create("Makhzen — demandes de stockage");
  const sh=ss.getActiveSheet();sh.setName(SHEET_NAME);sh.appendRow(HEADERS);
  PropertiesService.getScriptProperties().setProperty("SHEET_ID",ss.getId());
  Logger.log("Spreadsheet created: "+ss.getUrl());
}