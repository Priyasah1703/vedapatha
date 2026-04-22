import { useEffect, useMemo, useState } from "react";
import {
  CourseInitiationPopup,
  StatusBadge,
  StudentDetailsDrawer,
} from "./Popup";

const ROWS_PER_PAGE = 10;

function InitiateIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-3.5 w-3.5"
      fill="currentColor"
    >
      <path d="M8 1.4c.35 2.65 1.05 3.85 2.1 4.9C11.15 7.35 12.35 8.05 15 8.4c-2.65.35-3.85 1.05-4.9 2.1C9.05 11.55 8.35 12.75 8 15.4c-.35-2.65-1.05-3.85-2.1-4.9C4.85 9.45 3.65 8.75 1 8.4c2.65-.35 3.85-1.05 4.9-2.1C6.95 5.25 7.65 4.05 8 1.4Z" />
    </svg>
  );
}

function formatCourses(courses) {
  if (!courses?.length) {
    return "-";
  }

  if (courses.length <= 2) {
    return courses.join(", ");
  }

  return `${courses.slice(0, 2).join(", ")} +more`;
}

function buildInitiationStudent(user) {
  return {
    ...user,
    note: user.note ?? user.stageNote ?? "Student is ready for initiation",
    initiationCourses:
      user.initiationCourses ??
      user.courses.map((course, index) => ({
        id: `${user.id}-course-${index + 1}`,
        course,
        enabled: true,
        price: "",
        currency: "USD",
        validFrom: "",
        validTo: "",
      })),
  };
}

function ProgressCell({ value }) {
  if (typeof value !== "number") {
    return <span className="text-[#d7cec4]">-</span>;
  }

  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-20 rounded-full bg-[#ede8e0]">
        <div
          className="h-1.5 rounded-full bg-[#bb8d58]"
          style={{ width: `${Math.max(6, Math.min(value, 100))}%` }}
        />
      </div>
      <span className="text-[12px] font-medium text-[#776b60]">{value}%</span>
    </div>
  );
}

function Users({ users = [] }) {
  const [activePage, setActivePage] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [initiatingStudent, setInitiatingStudent] = useState(null);

  const totalPages = Math.max(1, Math.ceil(users.length / ROWS_PER_PAGE));

  const openStudentDetails = (user) => {
    setSelectedStudent(user);
  };

  useEffect(() => {
    setActivePage(1);
  }, [users]);

  const visibleUsers = useMemo(() => {
    const startIndex = (activePage - 1) * ROWS_PER_PAGE;
    return users.slice(startIndex, startIndex + ROWS_PER_PAGE);
  }, [activePage, users]);

  if (!users.length) {
    return (
      <section className="min-h-[280px] bg-[#f5f5f5] px-4 pb-8 sm:px-6 lg:px-20">
        <div className="rounded-[24px] border border-dashed border-[#dccdbb] bg-white px-8 py-14 text-center shadow-[0_6px_24px_rgba(121,88,38,0.04)]">
          <h2 className="font-serif text-[24px] font-semibold text-[#251f18]">
            No students found
          </h2>
          <p className="mt-3 text-[15px] text-[#9f9386]">
            Try a different name or change the stage filter to see more records.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="min-h-[calc(100vh-250px)] bg-[#f5f5f5] px-4 pb-8 sm:px-6 lg:px-20">
        <div className="overflow-hidden rounded-[22px] border border-[#e6ddd2] bg-white shadow-[0_6px_24px_rgba(121,88,38,0.04)]">
          <div className="overflow-x-auto">
            <div className="min-w-[1120px]">
              <div className="grid grid-cols-[260px_225px_365px_140px_105px_170px] border-b border-[#efe7dc] px-5 py-3 text-[11px] font-bold uppercase tracking-[1.8px] text-[#b4a697]">
                <span>Student</span>
                <span>Stage</span>
                <span>Courses</span>
                <span>Progress</span>
                <span>Country</span>
                <span />
              </div>

              {visibleUsers.map((user) => (
                <div
                  key={user.id}
                  className="grid grid-cols-[260px_225px_365px_140px_105px_170px] items-center border-b border-[#f0e7db] px-5 py-3 last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-xl text-[13px] font-semibold ${
                        user.avatarTone ?? "bg-[#efe9d5] text-[#6a6655]"
                      }`}
                    >
                      {user.initials}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-[#15120d]">
                        {user.name}
                      </p>
                      <p className="truncate text-[12px] text-[#a69a8c]">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => openStudentDetails(user)}
                      aria-label={`View details for ${user.name}`}
                      className="block cursor-pointer rounded-full text-left transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dca66c] focus-visible:ring-offset-2"
                    >
                      <StatusBadge stage={user.stage} size="sm" />
                    </button>
                  </div>

                  <p className="pr-6 text-[13px] text-[#6f6457]">
                    {formatCourses(user.courses)}
                  </p>

                  <ProgressCell value={user.progress} />

                  <p className="text-[13px] text-[#6f6457]">{user.country}</p>

                  <div className="flex items-center justify-start gap-2">
                    {user.stage === "Screened" && (
                      <button
                        type="button"
                        onClick={() => setInitiatingStudent(buildInitiationStudent(user))}
                        className="inline-flex h-8 items-center gap-1 rounded-xl bg-[#c59354] px-4 text-[12px] font-semibold text-white transition hover:bg-[#b68445]"
                      >
                        Initiate
                        <InitiateIcon />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openStudentDetails(user)}
                      className="inline-flex h-8 items-center rounded-xl border border-[#e5dbcf] bg-white px-4 text-[12px] font-semibold text-[#6c6155] transition hover:bg-[#fbf6f0]"
                    >
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#efe7dc] px-5 py-3 text-[13px] text-[#a19487] sm:flex-row sm:items-center sm:justify-between">
            <p>
              Page {activePage} of {totalPages}
            </p>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, index) => {
                const page = index + 1;
                const isActive = page === activePage;

                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setActivePage(page)}
                    className={`flex h-7 min-w-7 items-center justify-center rounded-[10px] border px-2 text-[12px] transition ${
                      isActive
                        ? "border-[#dca66c] bg-[#fffaf4] font-semibold text-[#b87429]"
                        : "border-[#e6ddd2] bg-white text-[#a19487] hover:bg-[#faf6f1]"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {selectedStudent && (
        <StudentDetailsDrawer
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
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

export default Users;
