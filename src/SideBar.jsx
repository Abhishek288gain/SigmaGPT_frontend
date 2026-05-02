
import "./SideBar.css";
import { MyContext } from "./MyContext";
import { useContext, useEffect } from "react";
import { v4 as uuidv4 } from 'uuid';
import server from "./environment.js";

export default function SideBar(){
    const {allThreads, setAllThreads, curThreadId, setCurThreadId, setNewChat, setPrompt, setReply, setPrevChats, user, setUser} = useContext(MyContext);
    const getAllthreads =  async () => { // all this func again and agin when change occure in curThreadId . threadId is change when we create thread or 
        try{
            const response = await fetch(`${server}/api/thread`,  {
                credentials: "include"
            }); // when we write chat in same threads  
               // Check status first
           //  if not ok → stop
            if (!response.ok) return;

            //  safe parsing
            const text = await response.text();

            if (!text) return; // no crash

            const res = JSON.parse(text);            
            const filteredData = res.map(thread => ({threadId: thread.threadId, title: thread.title}));
            // console.log(filteredData);
            setAllThreads(filteredData);

        } catch(err) {
            console.log("fail to access threads : ", err);
        }
    }

    useEffect(() => { // allThread will only when curThread will create
        getAllthreads();
    }, [curThreadId]);

    // this is for when we start we new fresh chat or thread
    const createNewChat = () => {
        setNewChat(true); // when we click on new Chat then we have to setprompty by user to "" and reply by gpt to null
        setPrompt(""); // here we initialize prompt ot empty str beacues we write a string like prompt in input 
        setReply(null); // and reply can comes in the form of obj or type thats why we Reinitialize as null
        setCurThreadId(uuidv4());
        setPrevChats([]);
    }

    //fetching all chat for specific thread
    const changeThread = async (newtThreadId) => {
        setCurThreadId(newtThreadId);
        try {
            const response = await fetch(`${server}/api/thread/${newtThreadId}`);
            const res = await response.json();
            // console.log(res.messages);
            setPrevChats(res.messages);
            setNewChat(false);// so that h1 will not display for all threat
            setReply(null);

        } catch(err) {
            console.log("Fail to fetch all thread : ", err);
        }
    }

    const deleteThread = async (delThreadId) => {
        try{
            const response = await fetch(`${server}/api/thread/${delThreadId}`, {
                method: "DELETE", 
                credentials: "include"
            });
            const res = await response.json();
            // console.log(res);

            //for not refresh page for check thread delete or not. we have to rerender our all thread again
            setAllThreads(prev => prev.filter(thread => thread.threadId !== delThreadId));//filter all thread except delThreadId thread

            if(delThreadId === curThreadId){// if we delete curThread where we chating . then it become no longer seeing
                createNewChat(); // and we move to new chat
            }

        } catch (err) {
            console.log("Fail to delete thread : ", err);
        } 
    }

    return (
        <section  className="sideBar">
            <h1>Hi Abhi</h1>
            {/* new Chat btn */}
            <button onClick={createNewChat}>
                <img src="/blacklogo.png" alt="SigmaGPT Logo" className="logo" />
                <span><i className="fa-solid fa-pen-to-square"></i></span>
            </button>

            {/* Histry */}
            <ul className="history">
                {
                    allThreads?.map((thread, idx) => (
                        <li key={idx}
                            onClick={() => changeThread(thread.threadId)}
                            className={thread.threadId === curThreadId ? "highLighted":""}
                        >
                            {thread.title}
                                <i
                                className="fa-solid fa-trash-arrow-up"
                                onClick={(e) => {
                                    e.stopPropagation();//Its event bubling here want ot delete li but we write event for icon. this auto pass event ot li
                                    deleteThread(thread.threadId);
                                }}
                                />
                        </li>
                    ))
                }

            </ul>
            {/*Sign who the app belongs to */}
            <div className="sign">
                <p>By Abhihek Jha &hearts;</p>
            </div>
            
        </section>
    )
}