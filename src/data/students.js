export const stageOptions = [
  "All Stages",
  "Interest Shown",
  "Screening Scheduled",
  "Screened",
  "Initiated",
];

export const courseCatalog = [
  "Rigveda Samhita",
  "Yajurveda Mantras",
  "Samaveda Chanting",
  "Atharvaveda Studies",
  "Vedic Sanskrit Grammar",
  "Vedic Rituals & Yagna",
  "Upanishad Philosophy",
  "Jyotish Shastra",
];

const stageNotes = {
  "Interest Shown":
    "Student has shown interest and is waiting for the next counseling follow-up.",
  "Screening Scheduled":
    "Screening slot is booked and the meeting details have been shared.",
  Screened: "Screening is complete and the student is ready for course initiation.",
  Initiated: "Learning path is active and progress tracking has started.",
};

const avatarTones = [
  "bg-[#efe9d5] text-[#6a6655]",
  "bg-[#dbe9d2] text-[#5e6850]",
  "bg-[#d7ebe1] text-[#5a7162]",
  "bg-[#d9e8ed] text-[#607585]",
  "bg-[#d9dced] text-[#606a8a]",
  "bg-[#ddd5fb] text-[#6e35ff]",
  "bg-[#eadceb] text-[#71576f]",
  "bg-[#f0dede] text-[#7f6666]",
  "bg-[#ece4d7] text-[#756b58]",
  "bg-[#dde5d1] text-[#687055]",
];

const cityRotationByCountry = {
  India: ["Pune", "Chennai", "Bengaluru"],
  Nepal: ["Kathmandu", "Pokhara", "Janakpur", "Biratnagar"],
  Australia: ["Sydney", "Melbourne", "Brisbane", "Perth"],
  "Sri Lanka": ["Colombo", "Kandy", "Galle"],
  Singapore: ["Singapore"],
  USA: ["Austin", "Seattle", "Newark"],
  UK: ["London", "Bristol", "Leicester", "Oxford", "Leeds", "Cardiff"],
  Canada: ["Toronto", "Vancouver", "Calgary", "Ottawa"],
};

const addressPrefixByCountry = {
  India: "Guru Marg",
  Nepal: "Pashupati Path",
  Australia: "Lotus Avenue",
  "Sri Lanka": "Temple Road",
  Singapore: "Serangoon Street",
  USA: "Veda Lane",
  UK: "Willow Court",
  Canada: "Maple Crescent",
};

const studentSeeds = [
  {
    name: "Arjun Joshi",
    email: "arjun.joshi0@mail.com",
    stage: "Interest Shown",
    country: "Nepal",
    courses: ["Rigveda Samhita", "Atharvaveda Studies"],
  },
  {
    name: "Rahul Patel",
    email: "rahul.patel1@mail.com",
    stage: "Interest Shown",
    country: "Australia",
    courses: ["Rigveda Samhita", "Yajurveda Mantras", "Samaveda Chanting"],
  },
  {
    name: "Varun Gupta",
    email: "varun.gupta2@mail.com",
    stage: "Screening Scheduled",
    country: "Sri Lanka",
    courses: ["Rigveda Samhita"],
  },
  {
    name: "Pooja Nair",
    email: "pooja.nair3@mail.com",
    stage: "Interest Shown",
    country: "India",
    courses: ["Atharvaveda Studies", "Vedic Sanskrit Grammar"],
  },
  {
    name: "Harish Reddy",
    email: "harish.reddy4@mail.com",
    stage: "Screening Scheduled",
    country: "Singapore",
    courses: ["Yajurveda Mantras", "Jyotish Shastra"],
  },
  {
    name: "Lakshmi Gupta",
    email: "lakshmi.gupta5@mail.com",
    stage: "Interest Shown",
    country: "USA",
    courses: ["Atharvaveda Studies", "Vedic Rituals & Yagna"],
  },
  {
    name: "Suresh Mishra",
    email: "suresh.mishra6@mail.com",
    stage: "Screening Scheduled",
    country: "Sri Lanka",
    courses: ["Jyotish Shastra"],
  },
  {
    name: "Suresh Pillai",
    email: "suresh.pillai7@mail.com",
    stage: "Interest Shown",
    country: "UK",
    courses: ["Yajurveda Mantras"],
  },
  {
    name: "Amit Mishra",
    email: "amit.mishra8@mail.com",
    stage: "Screened",
    country: "Australia",
    courses: ["Rigveda Samhita", "Atharvaveda Studies"],
  },
  {
    name: "Deepa Nair",
    email: "deepa.nair9@mail.com",
    stage: "Screening Scheduled",
    country: "UK",
    courses: ["Rigveda Samhita", "Samaveda Chanting", "Upanishad Philosophy"],
  },
  {
    name: "Siddharth Acharya",
    email: "siddharth.acharya10@mail.com",
    stage: "Interest Shown",
    country: "Canada",
    courses: ["Rigveda Samhita", "Atharvaveda Studies", "Upanishad Philosophy"],
  },
  {
    name: "Pooja Kumar",
    email: "pooja.kumar11@mail.com",
    stage: "Screened",
    country: "Australia",
    courses: ["Rigveda Samhita"],
  },
  {
    name: "Amit Sharma",
    email: "amit.sharma12@mail.com",
    stage: "Initiated",
    country: "UK",
    progress: 63,
    courses: ["Yajurveda Mantras"],
  },
  {
    name: "Karthik Joshi",
    email: "karthik.joshi13@mail.com",
    stage: "Screened",
    country: "USA",
    courses: ["Rigveda Samhita", "Atharvaveda Studies", "Vedic Rituals & Yagna"],
  },
  {
    name: "Deepa Verma",
    email: "deepa.verma14@mail.com",
    stage: "Interest Shown",
    country: "Canada",
    courses: ["Samaveda Chanting", "Atharvaveda Studies", "Vedic Sanskrit Grammar"],
  },
  {
    name: "Siddharth Iyer",
    email: "siddharth.iyer15@mail.com",
    stage: "Screened",
    country: "Canada",
    courses: ["Vedic Sanskrit Grammar", "Upanishad Philosophy", "Rigveda Samhita"],
  },
  {
    name: "Sneha Singh",
    email: "sneha.singh16@mail.com",
    stage: "Screened",
    country: "Canada",
    courses: ["Yajurveda Mantras", "Vedic Sanskrit Grammar", "Jyotish Shastra"],
  },
  {
    name: "Deepa Kumar",
    email: "deepa.kumar17@mail.com",
    stage: "Interest Shown",
    country: "Australia",
    courses: ["Rigveda Samhita", "Vedic Sanskrit Grammar", "Atharvaveda Studies"],
  },
  {
    name: "Gayatri Iyer",
    email: "gayatri.iyer18@mail.com",
    stage: "Screened",
    country: "Nepal",
    courses: ["Rigveda Samhita", "Upanishad Philosophy"],
  },
  {
    name: "Priya Sharma",
    email: "priya.sharma19@mail.com",
    stage: "Screened",
    country: "UK",
    courses: ["Samaveda Chanting", "Jyotish Shastra"],
  },
  {
    name: "Revathi Nair",
    email: "revathi.nair20@mail.com",
    stage: "Interest Shown",
    country: "Sri Lanka",
    courses: ["Yajurveda Mantras", "Vedic Sanskrit Grammar", "Rigveda Samhita"],
  },
  {
    name: "Harish Patel",
    email: "harish.patel21@mail.com",
    stage: "Interest Shown",
    country: "USA",
    courses: ["Rigveda Samhita", "Yajurveda Mantras", "Atharvaveda Studies"],
  },
  {
    name: "Vikram Reddy",
    email: "vikram.reddy22@mail.com",
    stage: "Initiated",
    country: "Singapore",
    progress: 88,
    courses: ["Samaveda Chanting"],
  },
  {
    name: "Harish Menon",
    email: "harish.menon23@mail.com",
    stage: "Interest Shown",
    country: "UK",
    courses: ["Rigveda Samhita"],
  },
  {
    name: "Lakshmi Rao",
    email: "lakshmi.rao24@mail.com",
    stage: "Initiated",
    country: "UK",
    progress: 18,
    courses: ["Jyotish Shastra"],
  },
  {
    name: "Gayatri Reddy",
    email: "gayatri.reddy25@mail.com",
    stage: "Initiated",
    country: "Singapore",
    progress: 58,
    courses: ["Samaveda Chanting", "Upanishad Philosophy", "Rigveda Samhita"],
  },
  {
    name: "Kavya Kumar",
    email: "kavya.kumar26@mail.com",
    stage: "Screening Scheduled",
    country: "Australia",
    courses: ["Rigveda Samhita", "Atharvaveda Studies", "Vedic Rituals & Yagna"],
  },
  {
    name: "Lakshmi Iyer",
    email: "lakshmi.iyer27@mail.com",
    stage: "Screening Scheduled",
    country: "UK",
    courses: ["Vedic Sanskrit Grammar", "Jyotish Shastra"],
  },
];

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function buildLocation(country, index) {
  const cityRotation = cityRotationByCountry[country] ?? ["Varanasi"];
  const city = cityRotation[index % cityRotation.length];
  const addressPrefix = addressPrefixByCountry[country] ?? "Ashram Road";

  return {
    city,
    address: `${120 + index}, ${addressPrefix}`,
  };
}

function buildPhone(index) {
  return `+91 ${String(9000001000 + index)}`;
}

function buildInitiationCourses(studentId, courses) {
  return courses.map((course, index) => ({
    id: `${studentId}-course-${index + 1}`,
    course,
    enabled: true,
    price: "",
    currency: "USD",
    validFrom: "",
    validTo: "",
  }));
}

export const userRecords = studentSeeds.map((student, index) => {
  const { city, address } = buildLocation(student.country, index);

  return {
    id: `VDS-${String(index + 1).padStart(4, "0")}`,
    initials: getInitials(student.name),
    name: student.name,
    email: student.email,
    phone: buildPhone(index + 1),
    country: student.country,
    city,
    address,
    stage: student.stage,
    stageNote: student.stageNote ?? stageNotes[student.stage],
    progress: typeof student.progress === "number" ? student.progress : null,
    avatarTone: avatarTones[index % avatarTones.length],
    courses: student.courses,
    ...(student.note ? { note: student.note } : {}),
  };
});

export const initiateStudents = userRecords
  .filter((student) => student.stage === "Screened")
  .map((student) => ({
    ...student,
    note: student.note ?? student.stageNote,
    initiationCourses: buildInitiationCourses(student.id, student.courses),
  }));
