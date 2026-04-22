import { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import DashboardCards from "./Home/Home";
import Searchbox from "./Home/Searchbox";
import Users from "./components/Users";
import Meetings from "./components/Meetings";
import Initiate from "./components/Initiate";
import CreateCourse from "./components/CreateCourse";
import MediaLibrary from "./components/MediaLibrary";
import EpisodeControl from "./components/EpisodeControl";
import { stageOptions, userRecords } from "./data/students";

function App() {
  const [activeTab, setActiveTab] = useState("Users");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStage, setSelectedStage] = useState("All Stages");

  const filteredUsers = useMemo(
    () =>
      userRecords.filter((user) => {
        const matchesSearch = user.name
          .toLowerCase()
          .includes(searchTerm.trim().toLowerCase());
        const matchesStage =
          selectedStage === "All Stages" || user.stage === selectedStage;

        return matchesSearch && matchesStage;
      }),
    [searchTerm, selectedStage],
  );

  const renderContent = () => {
    if (activeTab === "Meetings") {
      return <Meetings />;
    }

    if (activeTab === "Initiate") {
      return <Initiate />;
    }

    if (activeTab === "Create Course") {
      return <CreateCourse />;
    }

    if (activeTab === "Media Library") {
      return <MediaLibrary />;
    }

    if (activeTab === "Episode Control") {
      return <EpisodeControl />;
    }

    return (
      <>
        <Searchbox
          search={searchTerm}
          onSearchChange={setSearchTerm}
          stage={selectedStage}
          onStageChange={setSelectedStage}
          stages={stageOptions}
          resultCount={filteredUsers.length}
        />
        <Users users={filteredUsers} />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#f7f4ee]">
      <Navbar active={activeTab} onTabChange={setActiveTab} />
      <DashboardCards />
      {renderContent()}
    </div>
  );
}

export default App;
