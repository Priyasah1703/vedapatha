import { useState } from "react";
import { ExternalLinkPopup, StudentDetailsDrawer } from "./Popup";

const meetings = [
  {
    id: "VDS-0104",
    initials: "PS",
    name: "Pooja Singh",
    email: "pooja.singh25@mail.com",
    phone: "+91 9823226240",
    country: "India",
    city: "Pune",
    address: "312, MG Road",
    stage: "Screening Scheduled",
    avatarTone: "bg-[#ffe89b] text-[#9f6a12]",
    courses: [
      "Rigveda Samhita",
      "Yajurveda Mantras",
      "Samaveda Chanting",
      "Upanishad Philosophy",
    ],
    dateTime: "05 May 2026 | 10:49 am",
    meetingLink: "https://meet.vedas-lms.in/guru/004",
  },
  {
    id: "VDS-0111",
    initials: "AR",
    name: "Aditya Rao",
    email: "aditya.rao27@mail.com",
    phone: "+91 9823226241",
    country: "Australia",
    city: "Sydney",
    address: "88, Temple View",
    stage: "Screening Scheduled",
    avatarTone: "bg-[#ffe89b] text-[#9f6a12]",
    courses: ["Vedic Rituals & Yagna"],
    dateTime: "08 May 2026 | 12:05 am",
    meetingLink: "https://meet.vedas-lms.in/guru/011",
  },
  {
    id: "VDS-0119",
    initials: "PM",
    name: "Pooja Menon",
    email: "pooja.menon1@mail.com",
    phone: "+91 9823226242",
    country: "UK",
    city: "London",
    address: "41, Willow Court",
    stage: "Screening Scheduled",
    avatarTone: "bg-[#ffe89b] text-[#9f6a12]",
    courses: ["Vedic Sanskrit Grammar", "Jyotish Shastra"],
    dateTime: "18 May 2026 | 04:15 am",
    meetingLink: "https://meet.vedas-lms.in/guru/019",
  },
  {
    id: "VDS-0127",
    initials: "KR",
    name: "Karthik Rao",
    email: "karthik.rao13@mail.com",
    phone: "+91 9823226243",
    country: "USA",
    city: "Austin",
    address: "205, Veda Lane",
    stage: "Screening Scheduled",
    avatarTone: "bg-[#ffe89b] text-[#9f6a12]",
    courses: [
      "Rigveda Samhita",
      "Samaveda Chanting",
      "Atharvaveda Studies",
      "Upanishad Philosophy",
      "Vedic Rituals & Yagna",
    ],
    dateTime: "27 May 2026 | 05:02 am",
    meetingLink: "https://meet.vedas-lms.in/guru/027",
  },
  {
    id: "VDS-0129",
    initials: "DS",
    name: "Divya Sharma",
    email: "divya.sharma26@mail.com",
    phone: "+91 9823226244",
    country: "Singapore",
    city: "Singapore",
    address: "64, Serangoon Street",
    stage: "Screening Scheduled",
    avatarTone: "bg-[#ffe89b] text-[#9f6a12]",
    courses: [
      "Rigveda Samhita",
      "Atharvaveda Studies",
      "Vedic Rituals & Yagna",
    ],
    dateTime: "29 May 2026 | 10:36 pm",
    meetingLink: "https://meet.vedas-lms.in/guru/029",
  },
  {
    id: "VDS-0133",
    initials: "SS",
    name: "Sneha Singh",
    email: "sneha.singh8@mail.com",
    phone: "+91 9823226245",
    country: "Canada",
    city: "Toronto",
    address: "19, Maple Crescent",
    stage: "Screening Scheduled",
    avatarTone: "bg-[#ffe89b] text-[#9f6a12]",
    courses: ["Yajurveda Mantras", "Samaveda Chanting", "Jyotish Shastra"],
    dateTime: "19 Jun 2026 | 11:05 am",
    meetingLink: "https://meet.vedas-lms.in/guru/033",
  },
  {
    id: "VDS-0140",
    initials: "HR",
    name: "Harish Rao",
    email: "harish.rao20@mail.com",
    phone: "+91 9823226246",
    country: "Sri Lanka",
    city: "Colombo",
    address: "316, MG Road",
    stage: "Screening Scheduled",
    avatarTone: "bg-[#ffe89b] text-[#9f6a12]",
    courses: ["Atharvaveda Studies"],
    dateTime: "29 Jun 2026 | 05:45 pm",
    meetingLink: "https://meet.vedas-lms.in/guru/040",
  },
];

function Meetings() {
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  const handleOpenLink = () => {
    if (!selectedMeeting) {
      return;
    }

    window.open(selectedMeeting.meetingLink, "_blank", "noopener,noreferrer");
    setSelectedMeeting(null);
  };

  return (
    <>
      <section className="min-h-[calc(100vh-80px)] bg-[#f5f5f5] px-4 pb-6 pt-0 sm:px-6 lg:px-20">
        <div className="mb-5 flex items-end gap-2 px-1">
          <h1 className="font-serif text-[22px] font-semibold text-[#1d1b18]">
            Scheduled Guru Screenings
          </h1>
          <span className="pb-0.5 text-sm text-[#9c8f83]">(7)</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {meetings.map((meeting) => (
            <article
              key={meeting.email}
              className="rounded-[18px] border border-[#e8ded0] bg-white p-4 shadow-[0_6px_24px_rgba(121,88,38,0.05)]"
            >
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => setSelectedProfile(meeting)}
                  className="flex w-full items-start gap-4 rounded-[18px] text-left transition hover:bg-[#fcf8f2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dca66c] focus-visible:ring-offset-2"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#ffe89b] text-sm font-semibold text-[#9f6a12]">
                    {meeting.initials}
                  </div>

                  <div>
                    <h2 className="text-[15px] font-semibold text-[#16120d]">
                      {meeting.name}
                    </h2>
                    <p className="text-sm text-[#a29a91]">{meeting.email}</p>
                  </div>
                </button>
              </div>

              <div className="mb-4 flex min-h-[62px] flex-wrap content-start gap-2">
                {meeting.courses.map((course) => (
                  <span
                    key={course}
                    className="inline-flex h-6 items-center rounded-md border border-[#eadfce] bg-[#fffdfa] px-2.5 text-[11px] leading-none whitespace-nowrap text-[#8b7762]"
                  >
                    {course}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#efe7da] pt-3">
                <div className="flex items-center gap-2 text-[13px] font-semibold text-[#3c2f21]">
                  <span className="text-[#4b84ff]">&#128197;</span>
                  <span>{meeting.dateTime}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedMeeting(meeting)}
                  className="rounded-xl border border-[#bcd2ff] bg-[#f8fbff] px-4 py-1.5 text-xs font-semibold text-[#2f62ef] transition hover:bg-[#eef4ff]"
                >
                  Join -&gt;
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedMeeting && (
        <ExternalLinkPopup
          url={selectedMeeting.meetingLink}
          onClose={() => setSelectedMeeting(null)}
          onConfirm={handleOpenLink}
        />
      )}

      {selectedProfile && (
        <StudentDetailsDrawer
          student={selectedProfile}
          onClose={() => setSelectedProfile(null)}
        />
      )}
    </>
  );
}

export default Meetings;
