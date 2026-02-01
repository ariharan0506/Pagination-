import React from 'react'
import { returnPaginationRange } from '../utils/appUnits'

const Pagination = (props) => {
  
    let array = returnPaginationRange(props.totalPage,props.page,props.limit,props.siblings)
    
  return (
    <ul className="pagination pagination-md justify-content-center">
        <li className="page-item "><span className="page-link "   style={{cursor:'pointer'}} onClick={()=> props.onPageChange("&laquo;")}>&laquo;</span></li>
        <li className="page-item "><span className="page-link" style={{cursor:'pointer'}}  onClick={()=> props.onPageChange("&lsaquo;")}>&lsaquo;</span></li>
        {array.map((value,index) =>{

          if(value === props.page){
             return (
            <li key={index} className="page-item active"><span className="page-link" style={{cursor:'pointer'}} onClick={()=> props.onPageChange()}>{value}</span></li> )
          }
          else{
            return(
              <li key={index} className="page-item "><span className="page-link"  style={{cursor:'pointer'}} onClick={()=> props.onPageChange(value)}>{value} </span></li>  )
          }
        })}
        <li className="page-item "><span className="page-link" style={{cursor:'pointer'}} onClick={()=> props.onPageChange("&rsaquo;")}>&rsaquo;</span></li>
        <li className="page-item "><span className="page-link" style={{cursor:'pointer'}} onClick={()=> props.onPageChange("&raquo;")}>&raquo;</span></li>
    </ul>
  )
}

export default Pagination