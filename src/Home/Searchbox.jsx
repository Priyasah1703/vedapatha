import { useEffect, useRef, useState } from "react";

function SearchDropdown({
  search,
  onSearchChange,
  stage,
  onStageChange,
  stages,
  resultCount,
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="bg-[#f5f5f5] px-4 pb-5 sm:px-6 lg:px-20">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <input
            type="text"
            placeholder="Search by student name..."
            className="w-full rounded-2xl border border-[#e2d8cd] bg-white px-4 py-3 text-sm outline-none transition hover:border-[#c89f6d] focus:border-[#c89f6d] md:w-[280px]"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />

          <div ref={dropdownRef} className="relative w-full md:w-[220px]">
            <div
              className="flex cursor-pointer items-center justify-between rounded-2xl border border-[#e2d8cd] bg-white px-4 py-3 text-sm font-medium text-[#555352] transition hover:border-[#c89f6d]"
              onClick={() => setOpen(!open)}
            >
              {stage}
              <span
                className={`text-[#9c9997] transition ${open ? "rotate-180" : ""}`}
              >
                &#9660;
              </span>
            </div>

            {open && (
              <div className="absolute left-0 top-14 z-10 w-full overflow-hidden rounded-2xl border border-[#eadfce] bg-white shadow-[0_18px_40px_rgba(0,0,0,0.08)]">
                {stages.map((option) => (
                  <div
                    key={option}
                    onClick={() => {
                      onStageChange(option);
                      setOpen(false);
                    }}
                    className={`cursor-pointer px-4 py-3 text-sm transition ${
                      option === stage
                        ? " font-semibold text-[#141517]"
                        : "text-[#2d2925] hover:bg-[#507ff4]"
                    }`}
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <p className="text-sm text-[#9b8e81]">Showing {resultCount} students</p>
      </div>
    </div>
  );
}

export default SearchDropdown;
