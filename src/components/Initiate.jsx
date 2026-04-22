import { useState } from "react";
import { initiateStudents } from "../data/students";
import {
  CourseInitiationPopup,
  StatusBadge,
  StudentDetailsPopup,
} from "./Popup";
function InitiateSparkleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5"
      fill="currentColor"
    >
      <path d="M8 1.4c.35 2.65 1.05 3.85 2.1 4.9C11.15 7.35 12.35 8.05 15 8.4c-2.65.35-3.85 1.05-4.9 2.1C9.05 11.55 8.35 12.75 8 15.4c-.35-2.65-1.05-3.85-2.1-4.9C4.85 9.45 3.65 8.75 1 8.4c2.65-.35 3.85-1.05 4.9-2.1C6.95 5.25 7.65 4.05 8 1.4Z" />
    </svg>
  );
}
function Initiate() {
  const [viewingStudent, setViewingStudent] = useState(null);
  const [initiatingStudent, setInitiatingStudent] = useState(null);

  return (
    <>
      <section className="min-h-[calc(100vh-80px)] bg-[#f5f5f5] px-4 pb-6 pt-7 sm:px-6 lg:px-20">
        <div className="mb-5 px-1">
          <h1 className="font-serif text-[22px] font-semibold text-[#1d1b18]">
            Ready for Initiation
          </h1>
          <p className="mt-1 text-[15px] text-[#aa9c8f]">
            Set pricing, dates, and begin the learning path
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {initiateStudents.map((student) => (
            <article
              key={student.email}
              className="flex flex-col gap-5 rounded-[18px] border border-[#e8ded0] bg-white px-6 py-6 shadow-[0_6px_24px_rgba(121,88,38,0.04)] md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ddd5fb] text-xl text-[#6e35ff]">
                  {student.initials}
                </div>

                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <h2 className="text-[15px] font-semibold text-[#16120d]">
                      {student.name}
                    </h2>
                    <StatusBadge stage="Screened" size="sm" />
                  </div>

                  <p className="text-sm text-[#a29a91]">
                    {student.email} | {student.country}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {student.courses.map((course) => (
                      <span
                        key={course}
                        className="inline-flex h-6 items-center rounded-md border border-[#eadfce] bg-[#fffdfa] px-2.5 text-[11px] leading-none whitespace-nowrap text-[#8b7762]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 text-[15px] italic text-[#5e36ff]">
                    "{student.note}"
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end md:self-center">
                <button
                  type="button"
                  onClick={() => setViewingStudent(student)}
                  className="rounded-2xl border border-[#eadfce] bg-white px-8 py-3 text-sm font-semibold text-[#6d5d4d] transition hover:border-[#d6c3ae]"
                >
                  View
                </button>

                <button
                  type="button"
                  onClick={() => setInitiatingStudent(student)}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-[#c59354] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b68445]"
                >
                  Initiate
                  <InitiateSparkleIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {viewingStudent && (
        <StudentDetailsPopup
          student={viewingStudent}
          onClose={() => setViewingStudent(null)}
        />
      )}

      {initiatingStudent && (
        <CourseInitiationPopup
          student={initiatingStudent}
          onClose={() => setInitiatingStudent(null)}
        />
      )}
    </>
  );
}

export default Initiate;
