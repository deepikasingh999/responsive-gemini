import { useContext } from 'react'
import './Main.css'
import {Context} from '../../../context/context'
export const Main=()=>{

    const {onSent,recentPrompt, showResult,loading,resultData,input,setInput}=useContext(Context)
    return (
        <div className="main">
            <div className="nav">
                <p>Gemini</p>
                <img src="data:image/jpeg;base64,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" alt="" />
            </div>
            <div className="main-container">
                {!showResult?<><div className="greet">
                    <p><span>Hello, Dev.</span></p>
                    <p>How Can I Help You Today</p>
                </div>

                <div className="cards">
                    <div className="card">
                        <p>Suggest beautiful places to see on an upcoming road trip</p>
                        <i class="ri-compass-line"></i>
                    </div>

                     <div className="card">
                        <p>Briefly Summarize this concept: urban planning</p>
                       <i class="ri-lightbulb-flash-line"></i>
                    </div>
                     <div className="card">
                        <p>Brainstorem team bonding activities for our work retreat</p>
                       <i class="ri-chat-2-line"></i>
                    </div> <div className="card">
                        <p>Improve the readability of the following code</p>
                         <i class="ri-code-s-slash-line"></i>
                    </div>
                </div></>:
               <div className='result'>
                    <div className="result-title">
                        <i class="ri-group-fill"></i>
                        <p className='title'>{recentPrompt}</p>
                    </div>
                    <div className="result-data">
                      <img src="https://img.freepik.com/free-vector/robotic-artifi…1.991116792.1734796007&semt=ais_hybrid&w=740&q=80 " width="50px" alt="" />
                        {loading?<div className="laoder">
                            <hr />
                            <hr />
                            <hr />
                        </div>:<p className='output' dangerouslySetInnerHTML={{ __html: resultData }} />
                         }
                        
                       
                    </div>
                    </div>

                }

                <div className="main-bottom">
                    <div className="search-box">
                        <input onChange={(e)=>setInput(e.target.value)} type="text"
                         placeholder='enter a prompt here'
                         value={input}/>
                        <div>
                    <i class="ri-gallery-upload-fill"></i>
                            <i class="ri-mic-fill"></i>
                            <i class="ri-send-plane-fill" onClick={()=>onSent(input)}></i>
                        </div>
                        
                    </div>
                       <p className='bottom-info'>
                           Gemini may make mistakes. Using Gemini means you agree to the Terms of Use. See our Privacy Statement.
                        </p>

                </div>
            </div>
        </div>
    )
}