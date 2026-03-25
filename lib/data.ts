export const studentInfo = {
  name: "Manan Yadav",
  studentId: "590014681",
  program: "B.Tech CSE",
  semester: "Semester 4",
  status: "ACTIVE",
  academicSession: "2024-2028",
};

export const attendanceData = [
  {
    subject: "Software Engineering",
    present: 16,
    total: 22,
    percentage: 72.73,
  },
  {
    subject: "EDGE-SoftSkills",
    present: 7,
    total: 8,
    percentage: 87.5,
  },
  {
    subject: "Spatial Database Management",
    present: 15,
    total: 22,
    percentage: 68.18,
  },
  {
    subject: "Linear Algebra",
    present: 22,
    total: 25,
    percentage: 88,
  },
  {
    subject: "Writing with Impact",
    present: 4,
    total: 5,
    percentage: 80,
  },
  {
    subject: "Object Oriented Programming",
    present: 24,
    total: 29,
    percentage: 82.76,
  },
];

export const transcriptSemester1 = {
  courses: [
    {
      courseName: "Programming in C",
      courseCode: "CSEG1041",
      grade: "O",
      gradePoint: 10,
      credit: 5,
      attempt: 1,
    },
    {
      courseName: "Problem Solving",
      courseCode: "CSEG1027",
      grade: "A+",
      gradePoint: 9,
      credit: 2,
      attempt: 1,
    },
    {
      courseName: "Physics for Computer Engineers",
      courseCode: "PHYS1036",
      grade: "B",
      gradePoint: 7,
      credit: 5,
      attempt: 1,
    },
    {
      courseName: "Managing Self",
      courseCode: "SFLS0001",
      grade: "O",
      gradePoint: 10,
      credit: 2,
      attempt: 1,
    },
    {
      courseName: "Environment Sustainability & Climate Change (Theory)",
      courseCode: "SSEN0101",
      grade: "A+",
      gradePoint: 9,
      credit: 2,
      attempt: 1,
    },
    {
      courseName: "Advanced Engineering Mathematics - 1",
      courseCode: "MATH1059",
      grade: "B",
      gradePoint: 7,
      credit: 4,
      attempt: 1,
    },
    {
      courseName: "Linux Lab",
      courseCode: "CSEG1126",
      grade: "B",
      gradePoint: 7,
      credit: 2,
      attempt: 1,
    },
  ],
  totalCredits: 22,
  sgpa: 8.35,
  notionalPercentage: 83.5,
  date: "30-01-2025",
};

export const transcriptSemester2 = {
  courses: [
    {
      courseName: "Python Programming",
      courseCode: "CSEG1021",
      grade: "O",
      gradePoint: 10,
      credit: 4,
      attempt: 1,
    },
    {
      courseName: "Time & Priority Management",
      courseCode: "SFLS0002",
      grade: "A+",
      gradePoint: 9,
      credit: 2,
      attempt: 1,
    },
    {
      courseName: "Digital Electronics",
      courseCode: "ECEG1012",
      grade: "A",
      gradePoint: 8,
      credit: 3,
      attempt: 1,
    },
    {
      courseName: "Computer Organization and Architecture",
      courseCode: "CSEG1032",
      grade: "A+",
      gradePoint: 9,
      credit: 3,
      attempt: 1,
    },
    {
      courseName: "Data Structures and Algorithms",
      courseCode: "CSEG1043",
      grade: "A+",
      gradePoint: 9,
      credit: 5,
      attempt: 1,
    },
    {
      courseName: "Environment Sustainability & Climate Change (Living Lab)",
      courseCode: "SSEN0102",
      grade: "O",
      gradePoint: 10,
      credit: 2,
      attempt: 1,
    },
    {
      courseName: "Advanced Engineering Mathematics - 2",
      courseCode: "MATH1065",
      grade: "B",
      gradePoint: 7,
      credit: 4,
      attempt: 1,
    },
  ],
  totalCredits: 23,
  sgpa: 8.56,
  date: "14-08-2025",
};

export const transcriptSemester3 = {
  courses: [
    {
      courseName: "Social Internship",
      courseCode: "SLLS2001",
      grade: "A",
      gradePoint: 8,
      credit: 0,
      attempt: 1,
    },
    {
      courseName: "Leading Conversations",
      courseCode: "SFLS0003",
      grade: "A",
      gradePoint: 8,
      credit: 2,
      attempt: 1,
    },
    {
      courseName: "Design and Analysis of Algorithms",
      courseCode: "CSEG3053",
      grade: "A+",
      gradePoint: 9,
      credit: 4,
      attempt: 1,
    },
    {
      courseName: "Elements of AIML",
      courseCode: "CSAI2018",
      grade: "B",
      gradePoint: 7,
      credit: 3,
      attempt: 1,
    },
    {
      courseName: "Operating Systems",
      courseCode: "CSEG2060",
      grade: "O",
      gradePoint: 10,
      credit: 3,
      attempt: 1,
    },
    {
      courseName: "Discrete Mathematical Structures",
      courseCode: "CSEG2006",
      grade: "A",
      gradePoint: 8,
      credit: 3,
      attempt: 1,
    },
    {
      courseName: "Database Management Systems",
      courseCode: "CSEG2072",
      grade: "A",
      gradePoint: 8,
      credit: 5,
      attempt: 1,
    },
  ],
  totalCredits: 20,
  sgpa: 8.36,
  notionalPercentage: 82.8,
  date: "20-02-2026",
};

export const transcriptSemester4 = {
  status: "no-data",
  courses: [],
};

export const getTranscriptBySemester = (semester: string) => {
  switch (semester) {
    case "Semester 1":
      return transcriptSemester1;
    case "Semester 2":
      return transcriptSemester2;
    case "Semester 3":
      return transcriptSemester3;
    case "Semester 4":
      return transcriptSemester4;
    default:
      return { courses: [] };
  }
};
