//connecting css file
import './First.css'
//create New component
function First(props){
    console.log(props)
    return(
        <div>
        <h2>First Component</h2>
        {/* <h2>{props.data}</h2>  */}
        <h2>{props.data.eno}</h2>
        <h2>{props.data.name}</h2>
        <h2>{props.data.age}</h2>
        </div>
    )
}








export default First;