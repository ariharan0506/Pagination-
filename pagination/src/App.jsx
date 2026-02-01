import { useState } from 'react'
import './App.css'
import Table from './component/Table'
import {getLength, getUsers} from './api/users.js'
import Pagination from './component/Pagination.jsx'
import Quotes from './component/quotes.jsx'

function App() {
  const [page, setPage] = useState(3)
  const [limit,setLimit] = useState(5)
  let totalPage = Math.ceil(getLength() / limit)
  
  function handleFunction(value) {
      if(value === "&laquo;"  || value === " ..." ){
        setPage(1)
      }
      else if(value === "&lsaquo;"){
        if(page !== 1){
          setPage(page - 1)
        }
      }
      else if(value === "&rsaquo;"){
        if(page !== totalPage ){
          setPage(page + 1)
        }
      }
      else if(value === "&raquo;" || value === "... "){
        setPage(totalPage)
      }
      else{
        setPage(value);
      }
  }
  return (
    <>
    <div className="container">
      <Table users ={getUsers(page,limit)}/>
      <Pagination totalPage={totalPage}  page={page} limit={limit} siblings={1} onPageChange={handleFunction}/>
      <Quotes/>
    </div>
    </>
  )
}

export default App
