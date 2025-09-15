import './StateAssn.css'
import {useState} from 'react'

function StateAssn(){
    //state
    let [product,setProduct]=useState({pid:100,name:"TV",  mrp:500000})
    //discount state
       let [discountprice,setDiscountPrice]=useState(null)
    function  getDiscountPrice(discountPercent){
           let discount=product.mrp*(1-discountPercent/100)
           setDiscountPrice(discount)
    }
    return(
      <div>
        <h2>State of Product</h2>
        <h3>pid:{product.pid}</h3>
        <h3>name:{product.name}</h3>
        <h3>mrp:{product.mrp}</h3>
        <h3>{discountprice}</h3>
        <button onClick={()=>getDiscountPrice(15)}>15%</button>
         <button onClick={()=>getDiscountPrice(25)}>25%</button> 
         <button onClick={()=>getDiscountPrice(50)}>50%</button>
       </div>
    )
}
export default StateAssn;