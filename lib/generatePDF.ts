import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { studentInfo, transcriptSemester2, transcriptSemester3 } from "./data";

interface Course {
  courseName: string;
  courseCode: string;
  grade: string;
  gradePoint: number | null;
  credit: number;
  attempt: number;
}

interface TranscriptData {
  courses: Course[];
  totalCredits: number;
  sgpa: number;
  notionalPercentage?: number;
  date: string;
}

export function generateGradeCardPDF(semester: string, data: TranscriptData) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;

  let yPosition = margin;

  // Header - GRADE CARD title
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("GRADE CARD", pageWidth / 2, yPosition, { align: "center" });
  yPosition += 8;

  // Date aligned to the right
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Date : ${data.date}`, pageWidth - margin, yPosition, {
    align: "right",
  });
  yPosition += 8;

  // UPES Logo/Text
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(74, 47, 143);
  doc.text("UPES", pageWidth / 2, yPosition, { align: "center" });
  doc.setTextColor(0, 0, 0);
  yPosition += 8;

  // Info Table
  const infoTableData = [
    [`Enrollment No: ${studentInfo.studentId}`, `Name: ${studentInfo.name}`],
    [
      `Program: ${studentInfo.program}`,
      `Academic Session: ${studentInfo.academicSession}`,
    ],
  ];

  autoTable(doc, {
    startY: yPosition,
    head: [],
    body: infoTableData,
    margin: { left: margin, right: margin },
    didDrawPage: () => {},
    theme: "plain",
    styles: {
      fontSize: 10,
      cellPadding: 4,
    },
    columnStyles: {
      0: { halign: "left" },
      1: { halign: "right" },
    },
  });

  yPosition = (doc as any).lastAutoTable.finalY + 8;

  // Semester Heading
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text(`${semester}`, margin, yPosition);
  yPosition += 10;

  // Courses Table
  const tableData = data.courses.map((course) => [
    course.courseCode,
    course.courseName,
    course.credit.toString(),
    course.grade,
    "",
  ]);

  autoTable(doc, {
    startY: yPosition,
    head: [["Course Code", "Course Name", "Credits", "Grade", "Result"]],
    body: tableData,
    margin: { left: margin, right: margin },
    didDrawPage: () => {},
    headStyles: {
      fillColor: [30, 87, 153],
      textColor: [255, 255, 255],
      font: "helvetica",
      fontStyle: "bold",
      halign: "center",
      fontSize: 10,
    },
    bodyStyles: {
      fontSize: 10,
    },
    alternateRowStyles: {
      fillColor: [249, 250, 251],
    },
    columnStyles: {
      0: { halign: "center" },
      1: { halign: "left" },
      2: { halign: "center" },
      3: { halign: "center" },
      4: { halign: "center" },
    },
  });

  yPosition = (doc as any).lastAutoTable.finalY + 12;

  // Result section
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const resultText =
    semester === "Semester 3"
      ? "Current Semester Result: SGPA Qualifying Criteria Met"
      : "SGPA/CGPA Qualifying Criteria Met";

  doc.text(resultText, margin, yPosition);
  yPosition += 8;

  // Total Credits and SGPA on the right
  const creditText = `Total Credits: ${data.totalCredits}`;
  const sgpaText = `SGPA: ${data.sgpa}/10`;

  doc.text(creditText, pageWidth - margin - 50, yPosition, { align: "left" });
  doc.text(sgpaText, pageWidth - margin, yPosition, { align: "right" });
  yPosition += 10;

  // Notes section
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  const notes = [
    "**Appeared in Supplementary/Improvement",
    "RPM/RPF/Repeat: Repeat Term-end Examination",
    "SGPA: Semester Grade Point Average.",
    "CGPA: Cumulative Grade Point Average.",
  ];

  let notesY = yPosition;
  notes.forEach((note) => {
    if (notesY > pageHeight - 30) {
      doc.addPage();
      notesY = margin;
    }
    doc.text(note, margin, notesY);
    notesY += 5;
  });

  yPosition = notesY + 5;

  // Bottom info table
  const bottomTableData = [
    [
      "English",
      "Regular",
      `${data.notionalPercentage || (data.sgpa * 10).toFixed(1)}`,
      "X = CGPA*10, Where X denotes percentage",
    ],
  ];

  if (yPosition > pageHeight - 40) {
    doc.addPage();
    yPosition = margin;
  }

  autoTable(doc, {
    startY: yPosition,
    head: [
      [
        "Medium of Instruction",
        "Mode of Study",
        "Notional Percentage",
        "Formula",
      ],
    ],
    body: bottomTableData,
    margin: { left: margin, right: margin },
    didDrawPage: () => {},
    headStyles: {
      fillColor: [30, 87, 153],
      textColor: [255, 255, 255],
      font: "helvetica",
      fontStyle: "bold",
      fontSize: 9,
    },
    bodyStyles: {
      fontSize: 9,
    },
    columnStyles: {
      0: { halign: "center" },
      1: { halign: "center" },
      2: { halign: "center" },
      3: { halign: "left" },
    },
  });

  // Save the PDF
  const semesterNumber = semester.replace("Semester ", "");
  const filename = `SEM_GRADE_CARD_SEM${semesterNumber}_${studentInfo.studentId}.pdf`;
  doc.save(filename);
}
