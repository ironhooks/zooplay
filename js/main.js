const directDownloadUrl = "https://github.com/ironhooks/zooplay/raw/refs/heads/main/zooplay%20V%201.0.0.apk";
const googleDriveUrl = "https://drive.google.com/uc?export=download&id=1QrlHgRCWdqsWnvCbS-qJrPRM3ZhXbjVL";
const direct = document.getElementById("direct-download");
const drive = document.getElementById("drive-download");
const status = document.getElementById("download-status");
if (direct) direct.href = directDownloadUrl;
if (drive) drive.href = googleDriveUrl;
if (status) {
  direct?.addEventListener("click", () => { status.textContent = "Your ZooPLAY APK download is starting."; });
  drive?.addEventListener("click", () => { status.textContent = "Opening the Google Drive download."; });
}
