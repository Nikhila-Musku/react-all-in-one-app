//connecting css file 
import "./App.css"
// import StateDemo from './components/state-demo/StateDemo'
// import ApiDemo from './components/api-demo/ApiDemo'
// import ApiAssn from './components/api-assn/ApiDemoAssn'
// import StateAssn from './components/state-assn/StateDemoAssn'
// import EffectDemo from './components/effect-demo/EffectDemo'
// import FormDemo from './components/form-demo/FormDemo'
import FormAssn from './components/form-assn/FormAssn'



//making First component as child
// import First from './components/First';




//create component
function App(){ //root component
    // function test(){//function name in lowercamelcase inside root component
    //     console.log("test is called")
    // }
    //parameterized futn
    // function findsum(a,b){
    //   console.log("sum is",a+b)
    // }
    //findsum(10,20)
  //state
  //primitives(number,null,undefined,string)
  // let username="nikki"
  // let age=22
  //ref types(array,object)
  // let person={
  //   firstName:"Nikki",
  //   lastName:"Musku"
  // }
  // let skills=['css','bootstrap','react','css']
  // let arr=[10,20,30]
  // let emps=[
  //   {eno:100,name:"nikki",age:22},
  //   {eno:200,name:"prani",age:23},
  //   {eno:300,name:"mana",age:21},
  // ]
  //return react element(return max one element we can return two by placing in div)
  return(
    <div>
      <h1>Welcome to React</h1>
      {/* <StateDemo/> */}
      {/* <ApiDemo/> */}
      {/* <ApiAssn/>
      <StateAssn/> */}
      {/* <EffectDemo/> */}
      {/* <FormDemo/> */}
      <FormAssn/>
     

     {/* <p>Lorem, ipsum dolor.</p>//comments in react */}
     {/* creating js elements in react */}
     {/* <h2>username:{username}</h2>
     <h2>{age}</h2>
     <h2>fullname:{person.firstName} {person.lastName}</h2> */}
     {/* for iteration in react we use map method */}
     {/* {
      skills.map((s,index)=><h3 key={index}>{s}</h3>)
     } */}
     {/* handling events in react */}
     {/* <h4>Welcome to React</h4>
     <button onClick={test}>click</button>
     <button onClick={()=>findsum(10,20)}>sum</button> */}
     {/* Nested First component here */}
     {/* <First data={arr[0]}/>
      <First data={arr[1]}/>
       <First data={arr[2]}/> */}
       {/* <First data={emps[0]}/>
      <First data={emps[1]}/>
       <First data={emps[2]}/> */}
    </div>
  )
}

export default App;



//in vanilla js.it is imperative(giving each instructions to every element)
//to create element in DOM and write textcontent and make child to parent
//let h2=document.creatElement('h2')...  <h2></h2>
//h2.textContent="hello"  <h2>hello</h2>
//parent.appendChild(h2)

//let h1=document.querySelector("h1") //read elements from DOM
//h1.textContent="new content"

//handling events in js
//let btn=document.querySelector("button")
//btn.addEventListener("click",()=>{....})