import { useState } from "react";

const steps = [
  { id: 1, title: "Information" },
  { id: 2, title: "Categorization" },
  { id: 3, title: "Modules & Content" },
  { id: 4, title: "Benefits & Certificate" },
  { id: 5, title: "Review" },
];

const chantingOccasions = [
  "Daily Morning",
  "Daily Evening",
  "Sandhyavandana",
  "Homa/Yagna",
  "Festival",
  "Auspicious Ceremonies",
  "Pitru Karma",
  "Special Puja",
];

const linkedCourses = [
  "Rigveda Samhita",
  "Yajurveda Mantras",
  "Samaveda Chanting",
  "Atharvaveda Studies",
  "Vedic Sanskrit Grammar",
  "Upanishad Philosophy",
  "Vedic Rituals & Yagna",
  "Jyotish Shastra",
];

const reviewRows = [
  ["Title", "-"],
  ["Subtitle", "-"],
  ["Veda", "Rigveda"],
  ["Category", "Samhita"],
  ["Language", "Sanskrit"],
  ["Price", "0 INR"],
  ["Devata", "-"],
  ["Source", "-"],
];

const lightBorder = "border-[#e8ddd0]";
const lighterBorder = "border-[#eee5d9]";
const formBorder = "border-gray-300";
const inputBg = "bg-[rgba(255,255,255,0.92)]";
const softPanelBg = "bg-[rgba(255,255,255,0.92)]";


function StepBadge({ step, currentStep }) {
  if (step.id < currentStep) {
    return (
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#cff6de] text-[11px] font-bold text-[#008961]">
        ✓
      </span>
    );
  }

  if (step.id === currentStep) {
    return (
      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#f0bf5d] bg-[#fff5d7] text-[11px] font-semibold text-[#b46b08]">
        {step.id}
      </span>
    );
  }

  return (
    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f5f3ef] text-[11px] font-semibold text-[#b4aca4]">
      {step.id}
    </span>
  );
}

function SectionCard({ title, children, className = "" }) {
  return (
    <section
      className={`rounded-[18px] border ${lightBorder} bg-[#f5f5f5] p-5 shadow-[0_4px_18px_rgba(121,88,38,0.03)] ${className}`}
    >
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[2px] text-[#b0a08f]">
        {title}
      </p>
      {children}
    </section>
  );
}

function FieldLabel({ children }) {
  return (
    <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[1.5px] text-[#b0a08f]">
      {children}
    </label>
  );
}

function TextInput({ placeholder, value = "", className = "" }) {
  return (
    <input
      defaultValue={value}
      placeholder={placeholder}
      className={`h-10 w-full rounded-[10px] border ${formBorder} ${inputBg} px-4 text-sm text-[#55483b] outline-none placeholder:text-[#b2a6ba] ${className}`}
    />
  );
}

function TextArea({ placeholder, value = "", rows = 4 }) {
  return (
    <textarea
      defaultValue={value}
      rows={rows}
      placeholder={placeholder}
      className={`w-full rounded-[10px] border ${formBorder} ${inputBg} px-4 py-3 text-sm text-[#55483b] outline-none placeholder:text-[#b2a6ba]`}
    />
  );
}

function SelectInput({ options, value }) {
  return (
    <select
      defaultValue={value}
      className={`h-10 w-full rounded-[10px] border ${formBorder} ${inputBg} px-4 text-sm text-[#55483b] outline-none`}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function CreateCourse() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isCaptionEnabled, setIsCaptionEnabled] = useState(false);

  const nextStep = () =>
    setCurrentStep((step) => Math.min(step + 1, steps.length));
  const previousStep = () => setCurrentStep((step) => Math.max(step - 1, 1));

  const renderInformation = () => (
    <>
      <SectionCard title="Core Information">
        <div className="space-y-4">
          <div>
            <FieldLabel>Course Title</FieldLabel>
            <TextInput placeholder="e.g. Rigveda Samhita - Complete Mandala 1" />
          </div>

          <div>
            <FieldLabel>Subtitle</FieldLabel>
            <TextInput placeholder="A short tagline for the course" />
          </div>

          <div>
            <FieldLabel>Description</FieldLabel>
            <TextArea placeholder="Full course description..." />
          </div>

          <div>
            <FieldLabel>Summary</FieldLabel>
            <TextArea
              placeholder="Brief summary for course cards..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1.2fr_0.36fr_1.2fr_1.2fr]">
            <div>
              <FieldLabel>Price</FieldLabel>
              <TextInput placeholder="0" value="0" />
            </div>

            <div>
              <FieldLabel>Currency</FieldLabel>
              <SelectInput options={["INR", "USD", "EUR", "GBP","CAD","AUD"]} value="INR" />
            </div>

            <div>
              <FieldLabel>Language</FieldLabel>
              <SelectInput
                options={["Sanskrit", "English", "Hindi", "Tamil", "Telugu", "Kannada", "malayalam"]}
                value="Sanskrit"
              />
            </div>

            <div>
              <FieldLabel>Closed Captions</FieldLabel>
              <div className="flex h-10 items-center gap-3">
                <button
  type="button"
  onClick={() => setIsCaptionEnabled(!isCaptionEnabled)}
  className={`relative h-6 w-10 rounded-full border ${lighterBorder} transition ${
    isCaptionEnabled ? "bg-[#19a130d3]" : "bg-[#d9d5d1]"
  }`}
>
  <span
    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
      isCaptionEnabled ? "right-1" : "left-1"
    }`}
  />
</button>

<span className="text-sm text-[#8f8378]">
  {isCaptionEnabled ? "Enabled" : "Disabled"}
</span>
              </div>
            </div>
          </div>

          <div>
            <FieldLabel>Thumbnail Image URL</FieldLabel>
            <TextInput placeholder="https://... or upload" />
          </div>
        </div>
      </SectionCard>
    </>
  );

  const renderCategorization = () => (
    <div className="space-y-3">
      <SectionCard title="Categorization & Metadata">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <FieldLabel>Category</FieldLabel>
            <SelectInput
              options={["Samhita", "Mantra", "Chanting"]}
              value="Samhita"
            />
          </div>

          <div>
            <FieldLabel>Veda</FieldLabel>
            <SelectInput
              options={["Rigveda", "Yajurveda", "Samaveda", "Atharvaveda"]}
              value="Rigveda"
            />
          </div>

          <div>
            <FieldLabel>Textual Source</FieldLabel>
            <TextInput placeholder="e.g. Shukla Yajurveda, Kanva Shakha" />
          </div>

          <div>
            <FieldLabel>Kanda</FieldLabel>
            <TextInput placeholder="e.g. Kanda 1" />
          </div>

          <div>
            <FieldLabel>Anuvaka</FieldLabel>
            <TextInput placeholder="e.g. Anuvaka 1-5" />
          </div>

          <div>
            <FieldLabel>Opening Words</FieldLabel>
            <TextInput placeholder="e.g. Ishe tvorje tva..." />
          </div>

          <div>
            <FieldLabel>Primary Devata</FieldLabel>
            <TextInput placeholder="e.g. Agni, Indra, Vishnu" />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Chanting Details">
        <div>
          <FieldLabel>Chanting Occasions</FieldLabel>
          <div className="flex flex-wrap gap-2">
            {chantingOccasions.map((occasion) => (
              <button
                key={occasion}
                type="button"
                className={`rounded-[10px] border ${lightBorder} ${inputBg} px-4 py-2 text-xs font-medium text-[#7e6f61]`}
              >
                {occasion}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <FieldLabel>Chanting Note</FieldLabel>
          <TextArea
            placeholder="Special instructions for chanting practice..."
            rows={2}
          />
        </div>
      </SectionCard>

      <SectionCard title="Course Stats">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <FieldLabel>Total Lectures</FieldLabel>
            <TextInput placeholder="0" value="0" />
          </div>

          <div>
            <FieldLabel>Total Video Hours</FieldLabel>
            <TextInput placeholder="0" value="0" />
          </div>
        </div>
      </SectionCard>
    </div>
  );

  const renderModules = () => (
    <SectionCard title="Course Modules">
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          className="rounded-2xl bg-[#c59354] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b68445]"
        >
          + Add Module
        </button>
      </div>

      <div
        className={`flex min-h-[165px] flex-col items-center justify-center rounded-[16px] border border-dashed ${lightBorder} ${inputBg} px-6 text-center`}
      >
        <div className="mb-3 text-3xl">📦</div>
        <p className="text-[15px] text-[#9f93a7]">
          No modules yet - add your first module
        </p>
        <button
          type="button"
          className="mt-4 rounded-2xl bg-[#c59354] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b68445]"
        >
          + Add Module
        </button>
      </div>
    </SectionCard>
  );

  const renderBenefits = () => (
    <div className="space-y-3">
      <SectionCard title="Benefits">
        <div className="flex items-start gap-3">
          <span className="mt-3 text-[#c59354]">✦</span>
          <div className="w-full">
            <TextInput placeholder="Benefit 1..." />
            <button
              type="button"
              className={`mt-3 rounded-[12px] border ${lightBorder} ${inputBg} px-4 py-2.5 text-sm font-semibold text-[#7e6f61]`}
            >
              + Add Benefit
            </button>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Certificate">
        <div className="flex items-center gap-4">
          <button
            type="button"
            className={`relative h-6 w-10 rounded-full border ${lighterBorder} bg-[#d9d5d1]`}
          >
            <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white" />
          </button>
          <span className="font-medium text-[#493e35]">
            No certificate for this course
          </span>
        </div>
      </SectionCard>

      <SectionCard title="Linked Courses">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div>
            <FieldLabel>Complimentary Courses</FieldLabel>
            <div className="flex flex-wrap gap-2">
              {linkedCourses.map((course) => (
                <button
                  key={`complimentary-${course}`}
                  type="button"
                  className={`rounded-[10px] border px-4 py-2 text-xs font-medium ${
                    course === "Vedic Sanskrit Grammar"
                      ? "border-[#7ad8af] bg-[#cff5df] text-[#007f59]"
                      : `${lightBorder} ${inputBg} text-[#7e6f61]`
                  }`}
                >
                  {course}
                </button>
              ))}
            </div>
          </div>

          <div>
            <FieldLabel>Similar Courses</FieldLabel>
            <div className="flex flex-wrap gap-2">
              {linkedCourses.map((course) => (
                <button
                  key={`similar-${course}`}
                  type="button"
                  className={`rounded-[10px] border ${lightBorder} ${inputBg} px-4 py-2 text-xs font-medium text-[#7e6f61]`}
                >
                  {course}
                </button>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );

  const renderReview = () => (
    <SectionCard title="Course Summary">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_0.98fr]">
        <div>
          {reviewRows.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-[1fr_auto] items-center border-b border-[#f0e8dd] py-3 text-sm"
            >
              <span className="text-[#9e9185]">{label}</span>
              <span className="font-semibold text-[#2f2418]">{value}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <div
            className={`rounded-[14px] border ${lighterBorder} ${softPanelBg} px-4 py-4`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[1.8px] text-[#b0a08f]">
              Modules (0)
            </p>
            <p className="mt-2 text-sm text-[#d2c8bd]">No modules added</p>
          </div>

          <div
            className={`rounded-[14px] border ${lighterBorder} ${softPanelBg} px-4 py-4`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[1.8px] text-[#b0a08f]">
              Benefits
            </p>
          </div>

          <div
            className={`rounded-[14px] border ${lighterBorder} ${softPanelBg} px-4 py-4`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[1.8px] text-[#b0a08f]">
              Certificate
            </p>
            <p className="mt-2 text-sm text-[#2f2418]">No certificate</p>
          </div>
        </div>
      </div>
    </SectionCard>
  );

  const renderCurrentStep = () => {
    if (currentStep === 1) return renderInformation();
    if (currentStep === 2) return renderCategorization();
    if (currentStep === 3) return renderModules();
    if (currentStep === 4) return renderBenefits();
    return renderReview();
  };

  return (
<section className="min-h-[calc(100vh-80px)] bg-[#f5f5f5] px-4 pb-6 pt-0 sm:px-6 lg:px-20">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-serif text-[22px] font-semibold text-[#1d1b18]">
            Create Course
          </h1>
          <p className="mt-1 text-[15px] text-[#aa9c8f]">
            Build a complete Vedic learning course
          </p>
        </div>

        <button
          type="button"
          className="self-start rounded-2xl bg-[#c59354] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b68445] sm:self-auto"
        >
          Publish Course ✦
        </button>
      </div>

      <div
        className={`overflow-hidden rounded-[18px] border ${lightBorder} bg-white shadow-[0_4px_18px_rgba(121,88,38,0.03)]`}
      >
        <div className="grid grid-cols-1 md:grid-cols-5">
          {steps.map((step) => {
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setCurrentStep(step.id)}
                className={`flex items-center justify-center gap-2 border-b px-4 py-3 text-sm font-semibold transition md:border-b-0 ${
                  isActive
                    ? "border-[#c59354] bg-[#fffaf3] text-[#a35f09] md:border-b-2"
                    : "border-[#f1e8dc] text-[#b3aaa1] hover:bg-[#fffdfa]"
                } ${isCompleted ? "text-[#007f59]" : ""}`}
              >
                <StepBadge step={step} currentStep={currentStep} />
                <span>{step.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">{renderCurrentStep()}</div>

      <div className="mt-3 flex items-center justify-between">
        <div>
          {currentStep > 1 && (
            <button
              type="button"
              onClick={previousStep}
              className={`rounded-2xl border ${lightBorder} ${inputBg} px-5 py-3 text-sm font-semibold text-[#7e6f61] transition hover:border-[#dccdbb]`}
            >
              ← Back
            </button>
          )}
        </div>
        <div>
          {currentStep < steps.length ? (
            <button
              type="button"
              onClick={nextStep}
              className="rounded-2xl bg-[#c59354] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b68445]"
            >
              {currentStep === 1 && "Next: Categorization →"}
              {currentStep === 2 && "Next: Modules →"}
              {currentStep === 3 && "Next: Benefits →"}
              {currentStep === 4 && "Next: Review →"}
            </button>
          ) : (
            <button
              type="button"
              className="rounded-2xl bg-[#c59354] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b68445]"
            >
              Publish Course ✦
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default CreateCourse;
