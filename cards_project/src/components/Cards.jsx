import React from 'react'
import {Bookmark} from "lucide-react";
function cards(props) {
  return (
   <div className="card">
        <div>
          <div className="top">
          <img src={props.logo} alt="" />
          <button>Save <Bookmark size={15}></Bookmark></button>
        </div>
        <div className="center">
          <h3>{props.userName} <span>{props.jobTime}</span></h3>
          <h2>{props.jobApply}</h2>
          <div className='tags'>
            <h4>{props.tagF}</h4>
            <h4>{props.tagS}</h4>
          </div>
        </div>
        </div>
        <div className="bottom">
          <div>
          <h3>{props.jobP}</h3>
          <p>{props.location}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
  )
}

export default cards