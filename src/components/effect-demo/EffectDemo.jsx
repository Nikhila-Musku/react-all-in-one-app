import {useEffect,useState} from 'react'

function EffectDemo(){
    //state
    let [counter1,setCounter1]=useState(100)
     let [counter2,setCounter2]=useState(300)

    function changeCounter1(){
        setCounter1(counter1+1)
    }
    function changeCounter2(){
        setCounter2(counter2+1)
    }
    //useEffect hook waits until the initial rendering is completed
    //it calls effect function after that
    //if dependency array[] is empty,the effect function executes only once
    //if array has a state as dependency.then effect executes every time when that state changes

    useEffect(()=>{
        console.log("effect called")
    },[counter1]) 


    return(
        <div>
        <h2>Effect Demo</h2>
        <h3>counter-1:{counter1}</h3>
          <h3>counter-2:{counter2}</h3>
          <button onClick={changeCounter1} className="btn btn-success">counter-1</button>
          <button onClick={changeCounter2} className="btn btn-danger">counter-2</button>
         </div>  
    )
}

export default EffectDemo;

//1.render the component
//2.make external interaction(file,api,DOM etc..)

//initial render(loaded)
//re-render (state is changed)