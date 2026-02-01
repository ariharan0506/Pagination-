import React, { useState } from 'react'
import axios from 'axios'
import Color from './Color';

const Quotes = () => {
    const [quotes,setQuotes] = useState("Just Life You Only do Your Life don't lose Hope");
    const [author,setAuthor] = useState('- Brain')

const ColorDesign = () =>{

    const [color,setColor] = useState('#05ff9f')

    const getColor = (clr) => {

      setColor(clr)
    }
    return(

      <div className="colordiv pt-5 mb-5 d-grid justify-content-center">
      <div className="box" style={{backgroundColor:`${color}`, width:'210px', height:'100px'}}>
      </div>
      <Color getColor={getColor}/>
    </div>
    )
  }


    async function QuotesFunction(){

        try {
          let url = 'https://dummyjson.com/quotes/random';

          const response =  await axios.get(url)
          .then(res =>{

            const {quote,author} = res.data;

            setQuotes(res.data.quote)
            setAuthor(`- ${res.data.author}`)
          })
          .catch(error =>{
            console.log(error)
          })

        } catch (error) {
            console.log(error)
        }


    }

  return (
    <>
    <div className="container bg-light d-grid justify-content-center pt-5">

        <p>{quotes}</p>
        <p className='h5 d-grid justify-content-center '>{author}</p>
        <button className='btn btn-primary' onClick={QuotesFunction} >New Quotes</button>
    </div>
    <ColorDesign/>
    
     
    
    
    {/* <div className="colordiv pt-5 mb-5 d-grid justify-content-center">
      <div className="box" style={{backgroundColor:{color}, width:'150px', height:'100px'}}>
      </div>
      <Color getColor={getColor}/>
    </div> */}
    </>
  )
}

export default Quotes