import { useState } from "react";

const data = [
  {
    type: "video",
    title: "Agnihotra Procedure 1",
    duration: "24 min",
    size: "93 MB",
    date: "06 Feb 2025",
  },
  {
    type: "video",
    title: "Upanishad Lecture 2",
    duration: "38 min",
    size: "373 MB",
    date: "08 Jun 2025",
  },
  {
    type: "video",
    title: "Gayatri Mantra Explanation 3",
    duration: "45 min",
    size: "376 MB",
    date: "23 Oct 2025",
  },
  {
    type: "audio",
    title: "Chamakam Recital 1",
    duration: "24 min",
    size: "69 MB",
    date: "25 Nov 2025",
  },
  {
    type: "audio",
    title: "Sri Suktam 2",
    duration: "30 min",
    size: "19 MB",
    date: "01 Mar 2026",
  },
  {
    type: "pdf",
    title: "Glossary of Terms 1",
    duration: "48 pages",
    size: "1.2 MB",
    date: "21 Oct 2025",
  },
  {
    type: "pdf",
    title: "Sandhi Rules Reference 3",
    duration: "6 pages",
    size: "14.7 MB",
    date: "15 Sept 2025",
  },
];

export default function MediaLibrary() {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Videos", "Audio", "PDFs"];

  // ✅ FIXED FILTER
  const filteredData =
    activeTab === "All"
      ? data
      : data.filter((item) => {
          if (activeTab === "Videos") return item.type === "video";
          if (activeTab === "Audio") return item.type === "audio";
          if (activeTab === "PDFs") return item.type === "pdf";
        });

  const getTagColor = (type) => {
    if (type === "video") return "bg-blue-100 text-blue-600";
    if (type === "audio") return "bg-yellow-100 text-yellow-600";
    if (type === "pdf") return "bg-pink-100 text-pink-600";
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#f5f5f5] px-4 pb-6 pt-0 sm:px-6 lg:px-20">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-xl  font-serif font-semibold">Media Library</h1>
          <p className="text-sm text-gray-400">
            Upload and manage videos, audio files, and PDFs
          </p>
        </div>

        <button className="bg-[#c89b63] text-white px-4 py-2 rounded-lg text-sm">
          + Add Media
        </button>
      </div>

      <div className="bg-white rounded-xl p-2 flex gap-2 w-fit mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-lg text-sm ${
              activeTab === tab ? "bg-[#f7f7f7] font-semibold" : "text-gray-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#efededdf] text-gray-400">
            <tr>
              <th className="text-left p-3">TYPE</th>
              <th className="text-left p-3">TITLE</th>
              <th className="text-left p-3">DURATION / PAGES</th>
              <th className="text-left p-3">SIZE</th>
              <th className="text-left p-3">UPLOADED</th>
              <th className="text-left p-3">ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((item, index) => (
              <tr key={index}>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${getTagColor(item.type)}`}
                  >
                    {item.type}
                  </span>
                </td>

                <td className="p-3 font-medium">{item.title}</td>
                <td className="p-3 text-gray-500">{item.duration}</td>
                <td className="p-3 text-gray-500">{item.size}</td>
                <td className="p-3 text-gray-500">{item.date}</td>

                <td className="p-3">
                  <button className="text-red-500 border border-red-200 bg-red-50 px-3 py-1 rounded-lg text-xs">
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
