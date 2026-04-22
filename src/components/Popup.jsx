import { useMemo, useState } from "react";
import { courseCatalog } from "../data/students";

function ScreeningScheduledIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} fill="none">
      <circle cx="10" cy="10" r="6.4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="10" cy="10" r="2.3" fill="currentColor" />
    </svg>
  );
}

function ScreenedIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="none">
      <path
        d="M8 2.2 13.8 8 8 13.8 2.2 8 8 2.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="1.4" fill="currentColor" />
    </svg>
  );
}

function InitiatedIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="currentColor">
      <path d="M8 1.5c.34 2.58 1.01 3.76 2.03 4.79 1.03 1.02 2.21 1.69 4.79 2.03-2.58.34-3.76 1.01-4.79 2.03-1.02 1.03-1.69 2.21-2.03 4.79-.34-2.58-1.01-3.76-2.03-4.79-1.03-1.02-2.21-1.69-4.79-2.03 2.58-.34 3.76-1.01 4.79-2.03C6.99 5.26 7.66 4.08 8 1.5Z" />
    </svg>
  );
}

function InterestIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="none">
      <circle cx="8" cy="8" r="4.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8" cy="8" r="1.35" fill="currentColor" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="none">
      <path
        d="m5.25 5.25 9.5 9.5m0-9.5-9.5 9.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 text-[#5c7cff]" fill="none">
      <rect x="2" y="3" width="12" height="10" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="m3.4 5.1 4.6 3.6 4.6-3.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 text-[#ff4ca1]" fill="none">
      <path
        d="M4.16 2.93c.34-.34.9-.34 1.24 0l1.33 1.33c.34.34.34.9 0 1.24l-.94.94a9.74 9.74 0 0 0 3.77 3.77l.94-.94c.34-.34.9-.34 1.24 0l1.33 1.33c.34.34.34.9 0 1.24l-.88.88c-.72.72-1.8 1-2.8.73A11.68 11.68 0 0 1 2.56 6.6c-.27-1 .01-2.08.73-2.8l.87-.87Z"
        fill="currentColor"
      />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none">
      <circle cx="8" cy="8" r="6.5" fill="#4acb82" />
      <path d="M3 7.2h10M3.8 10.5h8.4M7.8 1.7c-1.9 1.8-3 4.1-3 6.3 0 2.2 1.1 4.5 3 6.3 1.9-1.8 3-4.1 3-6.3 0-2.2-1.1-4.5-3-6.3Z" stroke="#2f76ff" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true" className="h-6 w-6" fill="none">
      <path d="M3 3.3A1.8 1.8 0 0 1 4.8 1.5h8.4v12.8H5.7A2.7 2.7 0 0 0 3 17V3.3Z" fill="#efe7ff" />
      <path d="M13.2 1.5h1a.8.8 0 0 1 .8.8V15a.8.8 0 0 1-.8.8h-1V1.5Z" fill="#d7c6ff" />
      <path d="M3 3.3A1.8 1.8 0 0 1 4.8 1.5h8.4v12.8H5.7A2.7 2.7 0 0 0 3 17V3.3Zm10.2-1.8h1a.8.8 0 0 1 .8.8V15a.8.8 0 0 1-.8.8h-1" stroke="#7d5de8" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 text-[#1d1b18]" fill="none">
      <rect x="2.5" y="3.5" width="11" height="10" rx="1.8" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5 2.5V5M11 2.5V5M2.8 6h10.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SparkleIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="currentColor">
      <path d="M8 1.4c.35 2.65 1.05 3.85 2.1 4.9C11.15 7.35 12.35 8.05 15 8.4c-2.65.35-3.85 1.05-4.9 2.1C9.05 11.55 8.35 12.75 8 15.4c-.35-2.65-1.05-3.85-2.1-4.9C4.85 9.45 3.65 8.75 1 8.4c2.65-.35 3.85-1.05 4.9-2.1C6.95 5.25 7.65 4.05 8 1.4Z" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 shrink-0" fill="none">
      <path
        d="M8.9 2.27 13.7 11a1 1 0 0 1-.88 1.48H3.18A1 1 0 0 1 2.3 11l4.8-8.73a1 1 0 0 1 1.8 0Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M8 5.3v3.2m0 1.95h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

const statusConfig = {
  "Interest Shown": {
    Icon: InterestIcon,
    tones: "border-[#f3ca6a] bg-[#fff2c8] text-[#c57b14]",
  },
  "Screening Scheduled": {
    Icon: ScreeningScheduledIcon,
    tones: "border-[#96c4ff] bg-[#dcebff] text-[#2558d8]",
  },
  Screened: {
    Icon: ScreenedIcon,
    tones: "border-[#c9b2ff] bg-[#f0e9ff] text-[#7a4dff]",
  },
  Initiated: {
    Icon: InitiatedIcon,
    tones: "border-[#69e5b5] bg-[#d6fae9] text-[#007b61]",
  },
};

const badgeSizes = {
  sm: {
    wrapper: "h-8 gap-1.5 rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap",
    icon: "h-3 w-3",
  },
  md: {
    wrapper: "h-12 gap-2.5 rounded-full px-5 text-[17px] font-semibold whitespace-nowrap",
    icon: "h-[18px] w-[18px]",
  },
  lg: {
    wrapper: "h-16 gap-3 rounded-full px-9 text-[20px] font-semibold whitespace-nowrap sm:text-[22px]",
    icon: "h-5 w-5",
  },
};

const currencyOptions = ["INR", "USD", "GBP", "EUR", "CAD", "AUD"];

function CloseButton({ onClick, dark = false }) {
  return (
    <button
      type="button"
      aria-label="Close"
      onClick={onClick}
      className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition ${
        dark
          ? "border-[#4f4c48] bg-[#2d2c2a] text-[#d7d2cb] hover:bg-[#343331]"
          : "border-[#e7dfd4] bg-[#fcfaf6] text-[#9d958b] hover:bg-[#f8f2eb]"
      }`}
    >
      <CloseIcon />
    </button>
  );
}

function ModalShell({
  children,
  onClose,
  maxWidth = "max-w-[960px]",
  roundedClass = "rounded-[30px]",
  panelClassName = "bg-white text-[#1d1b18]",
  overlayClassName = "bg-[rgba(42,33,22,0.32)]",
}) {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${overlayClassName}`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`w-full overflow-hidden border ${roundedClass} ${maxWidth} ${panelClassName}`}
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

function DrawerShell({ children, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[rgba(25,20,16,0.14)] p-2 backdrop-blur-[4px] sm:p-3"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="h-full w-full max-w-[420px] overflow-y-auto rounded-[30px] border border-[#ece3d8] bg-white text-[#1d1b18] shadow-[0_24px_70px_rgba(34,24,14,0.14)]"
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

function DetailRow({ label, value, last = false }) {
  return (
    <div
      className={`flex items-center justify-between gap-6 py-3 text-[15px] ${
        last ? "" : "border-b border-[#efe8de]"
      }`}
    >
      <dt className="text-[#ada398]">{label}</dt>
      <dd className="text-right font-medium text-[#5d5650]">{value}</dd>
    </div>
  );
}

function CourseRow({ row, onChange, onRemove }) {
  return (
    <div className="rounded-[24px] border border-[#e6ddd2] bg-[#fffdfa] px-5 py-4 shadow-[0_2px_8px_rgba(121,88,38,0.02)]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3 pt-1">
          <BookIcon />
          <h3 className="font-serif text-[18px] text-[#17130d]">{row.course}</h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChange(row.id, { enabled: !row.enabled })}
            className={`relative h-8 w-16 rounded-full transition ${
              row.enabled ? "bg-[#0a8b67]" : "bg-[#d9d2c8]"
            }`}
          >
            <span
              className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-sm transition ${
                row.enabled ? "left-9" : "left-1"
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => onRemove(row.id)}
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#e7dfd4] bg-white text-[#ff493f] transition hover:bg-[#fff5f5]"
          >
            x
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-[1fr_0.72fr_0.9fr_0.9fr]">
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[1.7px] text-[#b0a395]">
            Price *
          </span>
          <input
            type="number"
            min="0"
            step="100"
            placeholder="e.g. 12000"
            value={row.price}
            onChange={(event) => onChange(row.id, { price: event.target.value })}
            className="h-[50px] w-full rounded-[16px] border border-[#e2d8cd] bg-white px-4 text-[15px] text-[#25211c] outline-none transition focus:border-[#c89f6d]"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[1.7px] text-[#b0a395]">
            Currency
          </span>
          <select
            value={row.currency}
            onChange={(event) => onChange(row.id, { currency: event.target.value })}
            className="h-[50px] w-full rounded-[16px] border border-[#e2d8cd] bg-white px-4 text-[15px] text-[#25211c] outline-none transition focus:border-[#c89f6d]"
          >
            {currencyOptions.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[1.7px] text-[#b0a395]">
            Valid From *
          </span>
          <input
            type="date"
            value={row.validFrom}
            onChange={(event) => onChange(row.id, { validFrom: event.target.value })}
            className="h-[50px] w-full rounded-[16px] border border-[#e2d8cd] bg-white px-4 text-[15px] text-[#25211c] outline-none transition focus:border-[#c89f6d]"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[1.7px] text-[#b0a395]">
            Valid To *
          </span>
          <input
            type="date"
            value={row.validTo}
            onChange={(event) => onChange(row.id, { validTo: event.target.value })}
            className="h-[50px] w-full rounded-[16px] border border-[#e2d8cd] bg-white px-4 text-[15px] text-[#25211c] outline-none transition focus:border-[#c89f6d]"
          />
        </label>
      </div>
    </div>
  );
}

export function StatusBadge({ stage, size = "md", className = "" }) {
  const config = statusConfig[stage] ?? statusConfig["Interest Shown"];
  const sizing = badgeSizes[size] ?? badgeSizes.md;
  const Icon = config.Icon;

  return (
    <span
      className={`inline-flex items-center border ${config.tones} ${sizing.wrapper} ${className}`}
    >
      <Icon className={sizing.icon} />
      <span>{stage}</span>
    </span>
  );
}

export function ExternalLinkPopup({ url, onClose, onConfirm }) {
  return (
    <ModalShell
      onClose={onClose}
      maxWidth="max-w-[470px]"
      panelClassName="border-[#43413f] bg-[#232220] text-white shadow-[0_28px_80px_rgba(0,0,0,0.35)]"
      overlayClassName="bg-[rgba(15,15,14,0.62)]"
    >
      <div className="px-8 py-8">
        <h2 className="text-[22px] font-semibold">Open external link</h2>
        <p className="mt-2 text-[15px] text-[#cbc5bc]">
          You are leaving Vedas LMS to visit an external link:
        </p>

        <div className="mt-5 break-all rounded-2xl border border-[#4c4946] bg-[#2d2c2a] px-5 py-4 text-[16px] leading-7 text-[#f3f0eb]">
          {url}
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-[#5c5954] px-6 py-3 text-[15px] font-semibold text-[#ede9e2] transition hover:bg-[#2d2c2a]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-2xl bg-[#f2efeb] px-6 py-3 text-[15px] font-semibold text-[#26221e] transition hover:bg-white"
          >
            Open link
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export function StudentDetailsPopup({ student, onClose }) {
  return (
    <ModalShell
      onClose={onClose}
      maxWidth="max-w-[640px]"
      panelClassName="border-[#ece3d8] bg-white text-[#1d1b18]"
    >
      <div className="border-b border-[#efe5da] px-7 py-7">
        <div className="flex items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ffe89b] text-[18px] text-[#9f6a12]">
              {student.initials}
            </div>

            <div>
              <h2 className="font-serif text-[20px] font-semibold text-[#262018]">
                {student.name}
              </h2>
              <p className="mt-1 text-[15px] text-[#b0a49a]">
                {student.id} | {student.email}
              </p>
            </div>
          </div>

          <CloseButton onClick={onClose} />
        </div>
      </div>

      <div className="px-7 py-7">
        <StatusBadge stage={student.stage ?? "Screened"} size="sm" />

        <div className="mt-5 rounded-[20px] border border-[#e6ddd2] px-7 py-6">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#b0a395]">
            Details
          </p>

          <dl className="mt-5">
            <DetailRow label="Phone" value={student.phone} />
            <DetailRow label="Country" value={student.country} />
            <DetailRow label="City" value={student.city} />
            <DetailRow label="Address" value={student.address} last />
          </dl>
        </div>
      </div>
    </ModalShell>
  );
}

export function StudentDetailsDrawer({ student, onClose }) {
  return (
    <DrawerShell onClose={onClose}>
      <div className="border-b border-[#efe5da] px-6 py-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl text-[18px] ${
                student.avatarTone ?? "bg-[#ffe89b] text-[#9f6a12]"
              }`}
            >
              {student.initials}
            </div>

            <div>
              <h2 className="font-serif text-[20px] font-semibold text-[#262018]">
                {student.name}
              </h2>
              <p className="mt-1 text-[13px] text-[#b0a49a]">
                {student.id} | {student.email}
              </p>
            </div>
          </div>

          <CloseButton onClick={onClose} />
        </div>
      </div>

      <div className="px-6 py-7">
        <StatusBadge stage={student.stage ?? "Screened"} size="sm" />

        <div className="mt-5 rounded-[20px] border border-[#e6ddd2] px-5 py-5">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#b0a395]">
            Details
          </p>

          <dl className="mt-5">
            <DetailRow label="Phone" value={student.phone} />
            <DetailRow label="Country" value={student.country} />
            <DetailRow label="City" value={student.city} />
            <DetailRow label="Address" value={student.address} last />
          </dl>
        </div>
      </div>
    </DrawerShell>
  );
}

export function CourseInitiationPopup({ student, onClose }) {
  const [courseRows, setCourseRows] = useState(
    student.initiationCourses.map((course) => ({ ...course })),
  );
  const [selectedCourse, setSelectedCourse] = useState("");
  const [removedCount, setRemovedCount] = useState(0);

  const availableCourses = useMemo(
    () =>
      courseCatalog.filter(
        (course) => !courseRows.some((row) => row.course === course),
      ),
    [courseRows],
  );

  const enabledRows = courseRows.filter((row) => row.enabled);
  const invalidRows = enabledRows.filter(
    (row) => !row.price.trim() || !row.validFrom.trim() || !row.validTo.trim(),
  );
  const total = enabledRows.reduce((sum, row) => {
    const value = Number(row.price);
    return Number.isFinite(value) ? sum + value : sum;
  }, 0);

  const updateRow = (rowId, patch) => {
    setCourseRows((currentRows) =>
      currentRows.map((row) => (row.id === rowId ? { ...row, ...patch } : row)),
    );
  };

  const removeRow = (rowId) => {
    setCourseRows((currentRows) => currentRows.filter((row) => row.id !== rowId));
    setRemovedCount((count) => count + 1);
  };

  const addCourse = () => {
    if (!selectedCourse) {
      return;
    }

    setCourseRows((currentRows) => [
      ...currentRows,
      {
        id: `${student.id}-${selectedCourse}-${currentRows.length}`,
        course: selectedCourse,
        enabled: true,
        price: "",
        currency: "USD",
        validFrom: "",
        validTo: "",
      },
    ]);
    setSelectedCourse("");
  };

  const handleSubmit = () => {
    if (!enabledRows.length || invalidRows.length > 0) {
      return;
    }

    onClose();
  };

  return (
    <ModalShell
      onClose={onClose}
      maxWidth="max-w-[900px]"
      roundedClass="rounded-[36px]"
      panelClassName="border-[#ece3d8] bg-white text-[#1d1b18] shadow-[0_28px_90px_rgba(34,24,14,0.16)]"
    >
      <div className="flex max-h-[88vh] flex-col">
        <div className="shrink-0 border-b border-[#efe5da] px-8 py-6">
          <div className="flex items-start justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#ddd5fb] text-[18px] text-[#6e35ff]">
                {student.initials}
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[2.4px] text-[#b1a495]">
                  Course Initiation
                </p>
                <h2 className="mt-1 font-serif text-[24px] font-semibold text-[#262018]">
                  {student.name}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[#7a726a]">
                  <span className="inline-flex items-center gap-2">
                    <MailIcon />
                    {student.email}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <PhoneIcon />
                    {student.phone}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <GlobeIcon />
                    {student.country}
                  </span>
                </div>
              </div>
            </div>

            <CloseButton onClick={onClose} />
          </div>

          <div className="mt-4 rounded-2xl border border-[#e3cdfd] bg-[#f6f1ff] px-5 py-3 text-[15px] text-[#7a48ff]">
            <span className="font-semibold">Screening Note:</span> {student.note}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-6">
          <div className="space-y-4">
            {courseRows.map((row) => (
              <CourseRow
                key={row.id}
                row={row}
                onChange={updateRow}
                onRemove={removeRow}
              />
            ))}

            <div>
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#b0a395]">
                Add Another Course
              </p>

              <div className="mt-3 flex flex-col gap-3 md:flex-row">
                <select
                  value={selectedCourse}
                  onChange={(event) => setSelectedCourse(event.target.value)}
                  className="h-[52px] flex-1 rounded-[18px] border border-[#e2d8cd] bg-white px-4 text-[15px] text-[#25211c] outline-none transition focus:border-[#c89f6d]"
                >
                  <option value="">+ Choose a course to add...</option>
                  {availableCourses.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={addCourse}
                  disabled={!selectedCourse}
                  className={`h-[52px] rounded-[18px] border px-7 text-[15px] font-semibold transition ${
                    selectedCourse
                      ? "border-[#e1d3c3] bg-white text-[#7a6550] hover:bg-[#fcf7f2]"
                      : "border-[#ece3d8] bg-white text-[#d0c7be]"
                  }`}
                >
                  + Add
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-[24px] border border-[#ece3d8] px-5 py-4 text-[15px] text-[#766c62] md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-6">
                <span>{enabledRows.length} course selected</span>
                <span>
                  <span className="font-semibold text-[#f04438]">{removedCount}</span>{" "}
                  removed
                </span>
              </div>

              <span className="text-[16px] font-semibold text-[#0a8b67]">
                Total: ${total}
              </span>
            </div>

            {invalidRows.length > 0 && (
              <div className="flex items-center gap-2 rounded-2xl border border-[#f3d26d] bg-[#fff4c9] px-4 py-3 text-[15px] text-[#c56c09]">
                <AlertIcon />
                <span>
                  Please fill in price, valid-from, and valid-to for all enabled courses before initiating.
                </span>
              </div>
            )}

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={onClose}
                className="rounded-2xl border border-[#e5dbcf] px-6 py-3 text-[15px] font-semibold text-[#746b62] transition hover:bg-[#fbf6f0]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={!enabledRows.length || invalidRows.length > 0}
                className={`inline-flex items-center justify-center gap-1.5 rounded-2xl px-9 py-4 text-[16px] font-semibold text-white transition ${
                  enabledRows.length && invalidRows.length === 0
                    ? "bg-[#d9c1a1] hover:bg-[#cfae84]"
                    : "bg-[#dccfc0] opacity-60"
                }`}
              >
                Initiate Learning
                <SparkleIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
