import { useState } from "react";
import TabContent from "./TabContent";

const tabsData = [
  { id: 1, title: "Profile", content: "This is profile information." },
  { id: 2, title: "Settings", content: "Change your settings here." },
  { id: 3, title: "Security", content: "Update your security preferences." }
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div className="tabs">
      <div className="tab-buttons">
        {tabsData.map((tab) => (
          <button
            key={tab.id}
            className={activeTab === tab.id ? "active" : ""}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <TabContent
        content={tabsData.find((tab) => tab.id === activeTab).content}
      />
    </div>
  );
}
