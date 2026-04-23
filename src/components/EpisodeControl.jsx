import { useState } from "react";

export default function EpisodeControl() {
  const [student, setStudent] = useState("");
  const [course, setCourse] = useState("");

  return (
    <section className="min-h-[calc(100vh-80px)] bg-[#f5f5f5] px-4 pb-6 pt-0 sm:px-6 lg:px-20">
      {/* Title */}
      <div className="mb-6">
        <h1 className="text-xl  font-serif font-semibold text-[#1f1b16]">
          Student Episode Control
        </h1>
        <p className="text-sm  text-[#9a8e82] mt-1">
          Enable or disable individual modules/episodes per student
        </p>
      </div>

      {/* Top Card */}
      <div className="bg-white rounded-2xl border border-[#eae9e7] p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Student Dropdown */}
          <div>
            <label className="text-xs tracking-[2px] uppercase  font-bold text-[#afaca9]  mb-2 block">
              Select Student
            </label>

            <select
              value={student}
              onChange={(e) => setStudent(e.target.value)}
              className="w-full rounded-xl border border-[#c1c1bc]  px-4 py-3 text-sm text-[#3b2f23] bg-white focus:outline-none "
            >
              <option value="">— Choose a student —</option>
              <option>Siddharth Kumar(VDS-0012)</option>
              <option> Priya Rao (VDS-0016)</option>
              <option> Arjun Patel (VDS-0019)</option>
              <option>Revathi Mishra (VDS-0026)</option>
            </select>
          </div>

          {/* Course Dropdown */}
          <div>
            <label className="text-xs tracking-[2px] uppercase font-bold text-[#afaca9] mb-2 block">
              Select Course
            </label>

            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="w-full rounded-xl border border-[#c9c9c8] px-4 py-3 text-sm text-[#3b2f23] bg-white focus:outline-none "
            >
              <option value="">— Choose a course —</option>
              <option>Rigveda Samhita — Mandala 1 Complete</option>
              <option>Yajurveda Mantras — Shukla Yajurveda Essentials</option>
              <option>Samaveda Chanting — Musical Vedic Recitation</option>
              <option>Vedic Sanskrit Grammar</option>
            </select>
          </div>
        </div>
      </div>

      {/* Empty State Card */}
      <div className="mt-6 bg-white rounded-2xl border border-[#eae9e7] shadow-sm flex flex-col items-center justify-center text-center py-20">
        {/* Icon */}
        <div className="w-6 h-10 border border-[#252320]  rounded-bxl flex items-center justify-center mb-4">
          <span className="text-[#1a1713] text-4xl ">†</span>
        </div>

        {/* Title */}
        <h2 className="text-lg  font-serif text-[#1f1b16]">
          Episode Access Manager
        </h2>

        {/* Description */}
        <p className="text-sm text-[#9a8e82] mt-2 max-w-md">
          Select a student and a course above to control which modules and
          episodes are visible to them. You can enable or disable individual
          videos, audio files, PDFs, and recording tests.
        </p>
      </div>
    </section>
  );
}
