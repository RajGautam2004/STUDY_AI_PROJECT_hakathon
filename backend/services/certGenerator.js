import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CERT_DIR = path.join(__dirname, "..", "certificates");

export function generateCertificate({ id, studentName, topic, score, total, date }) {
  if (!fs.existsSync(CERT_DIR)) fs.mkdirSync(CERT_DIR, { recursive: true });
  const filePath = path.join(CERT_DIR, `${id}.pdf`);

  const doc = new PDFDocument({ layout: "landscape", size: "A4", margin: 0 });
  const stream = fs.createWriteStream(filePath);
  doc.pipe(stream);

  const width = doc.page.width;
  const height = doc.page.height;

  // Background
  doc.rect(0, 0, width, height).fill("#0B1220");
  doc.rect(20, 20, width - 40, height - 40).lineWidth(2).stroke("#F5B841");
  doc.rect(30, 30, width - 60, height - 60).lineWidth(0.75).stroke("#F5B841");

  doc
    .fillColor("#F5B841")
    .fontSize(14)
    .font("Helvetica")
    .text("STUDY AI COMPANION", 0, 70, { align: "center" });

  doc
    .fillColor("#FFFFFF")
    .fontSize(38)
    .font("Helvetica-Bold")
    .text("Certificate of Achievement", 0, 100, { align: "center" });

  doc
    .fillColor("#C9D1E0")
    .fontSize(14)
    .font("Helvetica")
    .text("This certifies that", 0, 165, { align: "center" });

  doc
    .fillColor("#F5B841")
    .fontSize(30)
    .font("Helvetica-Bold")
    .text(studentName, 0, 190, { align: "center" });

  doc
    .fillColor("#C9D1E0")
    .fontSize(14)
    .font("Helvetica")
    .text(
      `has successfully completed the quiz on "${topic}" with a score of ${score}/${total} (${Math.round(
        (score / total) * 100
      )}%)`,
      100,
      235,
      { align: "center", width: width - 200 }
    );

  doc
    .fillColor("#8592A6")
    .fontSize(11)
    .text(`Issued on ${date}`, 0, height - 90, { align: "center" });

  doc
    .fillColor("#8592A6")
    .fontSize(9)
    .text(`Certificate ID: ${id}`, 0, height - 70, { align: "center" });

  doc.end();

  return new Promise((resolve, reject) => {
    stream.on("finish", () => resolve(filePath));
    stream.on("error", reject);
  });
}
