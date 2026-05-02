import { StrictMode, useState , useEffect} from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { MyContext } from "./MyContext.jsx";
import { v4 as uuidv4 } from "uuid";
import { useNavigate, BrowserRouter } from "react-router-dom";
import server from "./environment.js";

function Root() {
  const navigate = useNavigate();

  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [curThreadId, setCurThreadId] = useState(uuidv4());
  const [prevChats, setPrevChats] = useState([]); //we store all prompt+reply pair of curThread in Array. so that we can display all chats
  // of thread when user click on specfic threads
  const [newChat, setNewChat] = useState(true); // we start our with new chat or new Thread
  const [allThreads, setAllThreads] = useState([]);
  const [user, setUser] = useState(null);
  const [view, setView] = useState("menu");
    const [showSidebar, setShowSidebar] = useState(false);

  const providerValues = {
    prompt,setPrompt,
    reply,setReply,
    curThreadId,setCurThreadId,
    newChat,setNewChat,
    prevChats,setPrevChats,
    allThreads,setAllThreads,
    user, setUser,
    view, setView,
    showSidebar, setShowSidebar
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`${server}/api/me`, {
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          // console.log(data.user);
          setUser(data.user);
        } 
      } catch (err) {
        console.log(err, "User not is not exist !");
      }
    };

    fetchUser();
  }, []);

  return (
   
      <MyContext.Provider value={providerValues}>
        <App />
      </MyContext.Provider>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Root />
    </BrowserRouter>
  </StrictMode>
);
