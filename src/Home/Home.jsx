import { userRecords } from "../data/students";

const stageTotals = userRecords.reduce(
  (totals, student) => ({
    ...totals,
    [student.stage]: (totals[student.stage] ?? 0) + 1,
  }),
  {},
);

const uniqueCourses = new Set(
  userRecords.flatMap((student) => student.courses),
).size;

const summaryCards = [
  { label: "TOTAL", value: userRecords.length, tone: "text-black" },
  {
    label: "INTEREST",
    value: stageTotals["Interest Shown"] ?? 0,
    tone: "text-orange-800",
  },
  {
    label: "SCREENING",
    value: stageTotals["Screening Scheduled"] ?? 0,
    tone: "text-blue-700",
  },
  {
    label: "SCREENED",
    value: stageTotals.Screened ?? 0,
    tone: "text-purple-600",
  },
  {
    label: "INITIATED",
    value: stageTotals.Initiated ?? 0,
    tone: "text-green-600",
  },
  { label: "COURSES", value: uniqueCourses, tone: "text-[#b89464]" },
];

function DashboardCards() {
  return (
    <div className="grid grid-cols-1 gap-4 bg-[#f5f5f5] px-4 pb-6 pt-7 sm:grid-cols-2 sm:px-6 md:grid-cols-3 lg:grid-cols-6 lg:px-20">
      {summaryCards.map((card) => (
        <div
          key={card.label}
          className="w-full h-[110px] bg-white rounded-2xl border border-gray-200 hover:border-[#b89464] p-4 flex flex-col justify-between transition-all duration-300"
        >
          <p className="text-[11px] tracking-[2px] text-gray-400 font-semibold">
            {card.label}
          </p>
          <h2 className={`text-2xl font-serif font-semibold ${card.tone}`}>
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
