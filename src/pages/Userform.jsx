



import React, { useState } from 'react'
import Userinputs from "../components/Userinputs";
import Preview from "../components/Preview";
function Userform() {
  const[resumeData,setResumeData]=useState({
    fullName:"",
    location:"",
    job:"",
    email:"",
    phone:"",
    linkedin:"",
    github:"",
    degree:"",
    college:"",
    year:"",
    skills:[],
    summary:""
  })
  return (
    <div>
      <div className='container my-5'>
        <div className='row'>
          <div className='col-lg-6'>
             <Userinputs setResumeData={setResumeData} resumeData={resumeData}/>
              </div>
             <div className='col-lg-6'>
            {resumeData.fullName&&  <Preview resumeData={resumeData}/>} 
             </div>
        </div>
      </div>
    </div>
  )
}

export default Userform
