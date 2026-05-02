import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";
import { ScaleLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import Profile from "./Profile.jsx";
import SideBar from "./SideBar.jsx";
import server from "./environment.js";

export default function ChatWindow() {
  const navigate = useNavigate();
  const {
    prompt,
    setPrompt,
    reply,
    setReply,
    curThreadId,
    prevChats,
    setPrevChats,
    setNewChat,
    user,
    setUser,
    allThreads,
    setAllThreads,
    view, setView,
    showSidebar, setShowSidebar
  } = useContext(MyContext); // extract prompt var and reply var from MyContext. bcauese we want show msg on input box
  // during Msg enter and show msg (promot) with reply on window
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // initialy dropdown is false .
  const [loadingUser, setLoadingUser] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [showProfile, setShowProfile] = useState(false);


  const getReply = async () => {
    setNewChat(false); // after typing prompt in new chat we have remove start new chat msg from window
    setLoading(true);

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        //we already know We have to send threadId and msg to backend . so that backend can extract res form openRouter
        threadId: curThreadId,
        message: prompt,
      }),
    };

    try {
      const response = await fetch(`${server}/api/chat`, {
        ...options,
        credentials: "include",
      });

      const jsonReply = await response.json();
      // console.log(jsonReply);
      setReply(jsonReply.reply);
    } catch (err) {
      console.log("something went wrong : ", err);
    }
    setLoading(false);
  };

  //append new chat to prev Chat
  useEffect(() => {

    if (prompt && reply) {
      setPrevChats((prevChats) => [
        ...prevChats, // add prev existing chat in prevChat array when only changes occure in reply var druing rendering
        {
          // curChat happen by user and assistant
          role: "user",
          content: prompt,
        },
        {
          role: "assistant",
          content: reply,
        },
      ]);
    }
    setPrompt(""); // after saving all chat in prevChat Array set prompt as empty " "
  }, [reply]);

  const handleProfileClick = () => {
    setIsOpen(!isOpen);
  };
  // console.log(user);
  const handleLogout = async () => {
    await fetch(`${server}/api/logout`, {
      credentials: "include",
    });
    setUser(null);
    setAllThreads([]);
  };

  //thems
  useEffect(() => {
    if (!isOpen) {
      setView("menu");
    }
  }, [isOpen]);

  //voice feature
  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true; //  live typing

    recognition.start();

    //  START LISTENING
    recognition.onstart = () => {
      setIsListening(true);
    };

    // LIVE TEXT UPDATE
    recognition.onresult = (event) => {
      let transcript = "";

      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      setPrompt(transcript); // fill input box live
    };

    // STOP LISTENING
    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (err) => {
      console.log(err);
      setIsListening(false);
    };
  };
  
  return (
    
    <div className="chatWindow">

      {showProfile && (
        <Profile close={() => setShowProfile(false)} />
      )}

      <div className="navBar">
        <i 
          className="fa-solid fa-bars menuIcon"
          onClick={() => setShowSidebar(true)}
        ></i>

        <span>
          SigmaGPT <i className="fa-solid fa-angle-down"></i>
        </span>
        <div className="userIconDiv" onClick={handleProfileClick}>
          <span className="userIcon">
            <i className="fa-solid fa-user"></i>
          </span>
          <span>{user?.displayName}</span>
        </div>
      </div>
      {isOpen && (
        <div className="dropDown">
          {/* SETTINGS VIEW */}
          {view === "settings" ? (
            <>
              {/* Back button */}
              <div className="dropDownItems" onClick={() => setView("menu")}>
                <i className="fa-solid fa-arrow-left"></i> 
              </div>

              {/* Settings options */}
              <div className="dropDownItems">🌙 Theme: Dark / Light</div>

              <div className="dropDownItems">🔔 Notifications</div>

              <div className="dropDownItems">🔒 Privacy</div>
            </>
          ) : (
            <>
              {/* NORMAL MENU */}

              <div
                className="dropDownItems"
                onClick={() => setView("settings")}
              >
                <i className="fa-solid fa-gear"></i> Settings
              </div>

              <div className="dropDownItems">
                <i className="fa-solid fa-arrow-up-right-dots"></i> Upgrade Plan
              </div>

              {!user ? (
                <>
                  <div
                    className="dropDownItems"
                    onClick={() => navigate("/signup")}
                  >
                    <i className="fa-solid fa-user-plus"></i> Sign Up
                  </div>

                  <div
                    className="dropDownItems"
                    onClick={() => navigate("/login")}
                  >
                    <i className="fa-solid fa-right-to-bracket"></i> Login
                  </div>
                </>
              ) : (
                <>
                  <div
                    className="dropDownItems"
                    onClick={() => { 
                      setShowProfile(true);
                      setIsOpen(true);
                    }}
                  >
                    <i className="fa-solid fa-user"></i> Profile
                  </div>

                  <div className="dropDownItems" onClick={handleLogout}>
                    <i className="fa-solid fa-right-from-bracket"></i> Logout
                  </div>
                </>
              )}
            </>
          )}
        </div>
      )}
      <Chat></Chat>

      <ScaleLoader color="#fff" loading={loading}></ScaleLoader>

      <div className="chatInput">
        <div className="inputBox">
          <input
            type="text"
            placeholder="Ask Anything"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getReply(); // call your function
              }
            }}
          ></input>
      
          <div className="micBtn" onClick={startListening}>
            <i className={`fa-solid fa-microphone ${isListening ? "listening" : ""}`}></i>
          </div>

          <div id="submit" onClick={getReply}>
            <i className="fa-solid fa-paper-plane"></i>
          </div>
              
        </div>
        <p className="info">
          SigmaGPT can make mistakes. Check important info. See Cookie
          Preferences.
        </p>
      </div>
    </div>
  );
}
