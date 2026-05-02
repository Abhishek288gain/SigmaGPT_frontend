import "./Chat.css";
import { MyContext } from "./MyContext";
import { useContext, useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

export default function Chat(){
    const {newChat, prevChats, reply} = useContext(MyContext);
    const [latestReply, setLatestReply] = useState(null);
     
    //Seperate latestReply(means last reply) and add type effect in it.
    useEffect(() => {
        if (reply === null){ 
            setLatestReply(null); //here load all preChat. we not show type when we open new thread which means here reply will not exist
            return;
        } 
        if (!reply) return;
        if(!prevChats) return; // prevChat should exist
        const lastReplyContent = reply.split(" ");// we want ot sepreate content word by word
        setLatestReply(""); //  reset first
        let idx = 0;
        
        const intervalId = setInterval(() => { //we are printing the content in 40ms time dely 
            setLatestReply(lastReplyContent.slice(0, idx+1).join(" "));
            idx++; // here we track the content and setLatestReply in latestReply var word by word

            if(idx >= lastReplyContent.length) clearInterval(intervalId); // if we reach the content lenth mean content treverse succfuly
        }, 40);

        return () => clearInterval(intervalId); // return when we treverse all word of lastReplyContent 

    }, [reply]);

    return (
        <>
            {newChat && <h1>Start a New Chat!</h1>}
            <div className="chats">
                {/* //display the compo dynemicaly */}
                {
                    prevChats?.map((chat, idx) => { //prevChat=[{role: "user" , content: }, {role: assistant, content: }, .. ... .. ]
                        // if role = user then store this msg in userDiv and if role = assistant then stroe msg in gptDiv 
                        const isLast = idx === prevChats.length - 1;

                        // Hide last assistant message while typing
                        if (isLast && chat.role === "assistant" && latestReply !== null) {
                            return null;
                        }

                        return (
                            <div className={chat.role === "user" ? "userDiv" : "gptDiv"} key={idx}>
                            {chat.role === "user" ? (
                                <p className="userMsg">{chat.content}</p>
                            ) : (
                                <ReactMarkdown rehypePlugins={rehypeHighlight}>{chat.content}</ReactMarkdown>
                            )}
                            </div>
                        );
                    })
                }

                {
                    prevChats.length > 0 && latestReply !== null &&
                    <div className="gptDiv" key={"typing"}>
                        <ReactMarkdown rehypePlugins={rehypeHighlight}>{latestReply}</ReactMarkdown>
                    </div>
                    
                }

                {/* { // all print last chat when we simply open prevChats
                    prevChats.length > 0 && latestReply === null &&
                    <div className="gptDiv" key={"non-typing"}>
                        <ReactMarkdown rehypePlugins={rehypeHighlight}>{prevChats[prevChats.length-1].content}</ReactMarkdown>
                    </div>
                } */}
               
               
            </div>
        
         </>
    )
}