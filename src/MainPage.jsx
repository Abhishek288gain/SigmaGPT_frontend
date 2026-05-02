import "./App.css";
import ChatWindow from "./ChatWindow";
import SideBar from "./SideBar";
import Chat from "./Chat";
import { MyContext } from "./MyContext";
import { useState, useContext } from "react";
import { v4 as uuidv4 } from "uuid";
import "./MainPage.css";

function MainPage() {
  const { showSidebar, setShowSidebar } = useContext(MyContext);
  return (
    <div className="main">
      {/* 🖥️ Desktop sidebar */}
      <div className="desktopSidebar">
        <SideBar />
      </div>

      {/* 💬 Main content */}
      <ChatWindow />

      {/* 📱 Mobile sidebar overlay (PUT HERE) */}
      {showSidebar && (
        <div className="sidebarOverlay" onClick={() => setShowSidebar(false)}>
          <div className="mobileSidebar" onClick={(e) => e.stopPropagation()}>
            <SideBar />
          </div>
        </div>
      )}
    </div>
  );
}

export default MainPage;
