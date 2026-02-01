import { flatMap } from 'lodash';
import React, { useState } from 'react'


const Color = ({getColor}) => {

    

    const [activeColor,setActivecolor] = useState('#05ff9f')
    const [copypaste,setCopyPaste] = useState(false)

    function clickColorFunction(event){
            const {value} = event.target;
            setActivecolor(value)
            getColor(value)
    }

    const  clickButtonFunction = async() => {
        try {
            setCopyPaste(true)
            await navigator.clipboard.writeText(activeColor)

            setTimeout(() => {
                setCopyPaste(false)
            }, 2000);
            
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <>
    <div className='d-flex mt-2 align-items-center'>
        <input type="color" onChange={clickColorFunction} value={activeColor} style={{height:'35px', cursor:'pointer'}}/>
        <div className='ps-2'>{activeColor}</div>
        <button onClick={clickButtonFunction} className='btn  ms-4 d-grid  '  style={{width:'70px',border:'1px solid grey', height:'35px', fontSize:'14px', alignItems:'center'}}>Copy</button>
      
    </div>
      <p style={{textAlign:'end'}}>{copypaste && "copied!"}</p>
    </>
  )
}

export default Color