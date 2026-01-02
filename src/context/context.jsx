
import { createContext, useEffect, useState } from "react";
import main from "../config/gamini";

export const Context = createContext();

const ContextProvider = (props) => {
  let [input,setInput] = useState("");
  let [recentPrompt,setRecentPrompt] = useState("");
  let [prePrompts, setPrePrompts] = useState([]);

  let [showResult,setShowResult] = useState(false);
  let [loading,setLoading] = useState(false);
  let [resultData,setResultData]= useState("");

const delayPara=(index,nextWord)=>{
      setTimeout(() => {
        setResultData(prev=>prev+nextWord)
      }, 75*index);
}
const newChat=()=>{
  setLoading(false)
  setShowResult(false)
}


  let onSent = async (prompt) => {
    setResultData("")
    setLoading(true)
    setShowResult(true)
    let response;
   if (prompt !== undefined) {
  setPrePrompts(prev => [...prev, prompt]); 
  response = await main(prompt);
  setRecentPrompt(prompt);
}
    else{
      setPrePrompts(prev=>[...prev,input])
      setRecentPrompt(input)
      response = await main(input);
    }
    let responseArray=response.split("**")
    let newResponse="";
    for(let i=0;i<responseArray.length;i++){
      if(i===0 || i%2 !==1){
        newResponse +=responseArray[i]
      }else {
        newResponse += "<b>"+responseArray[i]+"</b>";
;
      }
    }
    let newResponse2=newResponse.split("*").join("</br>")
   let newResponearray=newResponse2.split(" ")
   for(let i=0;i<newResponearray.length;i++){
    const nextWord=newResponearray[i]
    delayPara(i,nextWord+" ")
   }
    setLoading(false)
    setInput("")
     
  };

  
  const contextValue = {
   prePrompts,
  setPrePrompts,
   onSent,
   setRecentPrompt,
   recentPrompt,
   showResult,
   loading,
   resultData,
   input,
   setInput,
   newChat,
   
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
