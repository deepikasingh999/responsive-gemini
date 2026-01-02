import { useState } from 'react'
import './Sidebar.css'
import { useContext } from 'react'
import { Context } from '../../../context/context'
export const  Sidebar=(()=>{

    const [extended,setExtended]=useState(false)
    const {onSent,prePrompts,setRecentPrompt,newChat}=useContext(Context)
        
const loadPrompt=async (prompt) =>{
  setRecentPrompt(prompt)
  await onSent(prompt)
}
   return(
        <div className="sidebar">
         <div className='top'>
            <i className="ri-menu-line menu"  onClick={()=>setExtended(pre=>!pre)}></i>
            <div className="new-chat" onClick={()=>newChat()}>
                <i className="ri-add-large-line"></i>
                {extended?<p>New Chat</p>:null} 
                </div>

                  {extended
                  ? <div className="recent">
                <p className="recent-title">Recent</p>
                
            {prePrompts.map((item,index)=>{
                return(
             <div className="recent-entry" key={index} onClick={() => loadPrompt(item)} 
>
                <i className="ri-message-2-line"></i>
            <p>{item.slice(0,18)}...</p>
            </div>
                )
            })}
            
            </div>
            : null}
            
         </div>


         <div className="bottom">
            <div className="bottom-item recent-entry">
              <i className="ri-question-line" ></i>
            {extended? <p>Help</p>:null}
            </div>

             <div className="bottom-item recent-entry">
               <i className="ri-login-circle-line" ></i>
               {extended? <p>Activity</p>:null}
               
            </div>
             <div className="bottom-item recent-entry">
               <i className="ri-settings-2-line"></i>
               {extended? <p>Setting</p>:null}
            </div>
             
         </div>
        </div>
    )
})