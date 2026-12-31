const APP_TITLE = "ST. JOSEPH THE WORKER WEARVILL NEW YEAR 2027";
const DRIVE_FOLDER_NAME = "ST. JOSEPH THE WORKER WEARVILL NEW YEAR 2027 - Photo Strips";

function doGet() {
  return HtmlService.createHtmlOutputFromFile("christmas-photobooth")
    .setTitle(APP_TITLE)
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

function savePhotoStrip(dataUrl, fileName, eventName) {
  if (!dataUrl || !/^data:image\/png;base64,/.test(dataUrl)) {
    throw new Error("Photo strip is missing or is not a PNG image.");
  }

  const match = dataUrl.match(/^data:(image\/png);base64,(.+)$/);
  const bytes = Utilities.base64Decode(match[2]);
  const safeName = String(fileName || "New-Year-2027-Photo-Strip.png")
    .replace(/[\\/:*?"<>|]/g, "-").slice(0, 120);

  const folderIterator = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  const folder = folderIterator.hasNext()
    ? folderIterator.next()
    : DriveApp.createFolder(DRIVE_FOLDER_NAME);

  const file = folder.createFile(Utilities.newBlob(bytes, match[1], safeName));
  file.setDescription("Event: " + String(eventName || APP_TITLE) + " | Accepted photobooth photo strip.");
  return {
    success: true,
    fileName: file.getName(),
    fileUrl: file.getUrl(),
    folderUrl: folder.getUrl()
  };
}
