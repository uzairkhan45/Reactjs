// import { useState } from "react";   ##########################30          30     30

// note ;;;;;  useEffect in hooks so here we discussed how to controll the side effect come from useState
// //     console.log("callOnce called");
    
// //   }

  

// //   const [count, setCount] = useState(0);
// //   const [data, setData]=useState(0)
  
// //   useEffect(()=>{
// //    callOnce();
// //   },[]) =>....>>>>>>>>>> here by empty array we passed that we want to run once and the value of counter and 
// data should updated that all instead of this empty Array we passed inside props or we can set for one like for count or data


  

// //   return (
// //     <>
// //       <h1>useEffect hooks </h1>
// //       <button onClick={()=>setCount(count+1)}>count{count}</button>
// //       <button onClick={()=>setData(data+1)}>data{data}</button>
// //     </>
// //   )
// // }

// // export default App
//  controlled useEffect side effect from props

import { useEffect } from "react";

        
//     const Counter=(count,Data)=>{
       
//         const handlerCounter=()=>{
//             console.log("handlerCounter called");
            
//         }

//         const handlerData=()=>{
//             console.log("handlerData called");
            
//         }

//         useEffect(()=>{
//            handlerCounter();
           
//         }, [])

//        useEffect(()=>{
//         handlerData();
//        },[Data])

//         return(
//             <div>
//                 <h1>counter value {Counter}</h1>
//                 <h1>Data value {Data}</h1>
//             </div>
//         )
//     }

//     export default Counter;

   
// const [count,setCount]=useState(0);
// const [data,setData]=useState(0);


  
//   return(

// <div>
//      <Counter count={count} data={d}/>
//      <button onClick={()=>setCount(count+1)}>Counter</button>
//      <button onClick={()=>setData(data+1)}>Data</button>
// </div>
//   )
// }


// export default App;

// 32 ####################useEffec hook life cycle    phases 1 mounting 2 updating 3 unmounting

// mounting = visibility in screen   its mean through useEffect we can controlled mounting updating and unmounting 

// const Counter=({count,data})=>{
//     useEffect(()=>{
//         console.log("mounting only");
        
//     },[]);

//     useEffect(()=>{
//         console.log("update phase only");
        
//     })


// return(
//     <div>
//         <h1>Counter value {count}</h1>
//         <h1>Data vale {data}</h1>
//     </div>
// )

// }

// export default Counter;

// function App(){       #### this is also the part of the above code

// const [count,setCount]=useState(0);
// const [data,setData]=useState(0);
// const [display,setDisplay]=useState(true);


//   return(
//     <div>
//    {
//     display? <Counter count={count} data={data}/>: null
//    }
//    <button onClick={()=>setCount(count+1)}>Counter</button>
//    <button onClick={()=>setData(data+1)}>Data</button>
//    <button onClick={()=>setDisplay(!display)}>Toggle</button>
//     </div>
//   )
// }

// export default App; 

// ###########@@@@@@@@@@@%%%%%%%%%&&&&&&&&&&&&$$$$$$$$$$$$$$$$$

// 40 number lecture about useRef 

//  1. useRef mean we can controlled parent element by child or vise versa 
// this way of acces child from parent and parent from child is not recomended 
// becouse we dicrectly doing this by dom acces and that is not recomended in react
//  the recomended way is to use useState 
import {useRef} from "react"



// function App(){

//     const inputRef= useRef(null);
//     const inputHandler=()=>{
//         console.log(inputRef);
//         inputRef.current.focus();
//         inputRef.current.style.color='red'
        
//     }

//     const toggleHandler=()=>{
      
//        if( inputRef.current.style.display!='none'){
//               inputRef.current.style.display='none'
//        }else{
//          inputRef.current.style.display='inline'
//        }
//     }


//   return(
//     <div>
//    <h1>useRef</h1>
//   <button onClick={toggleHandler}>Toggle</button>

//    <input ref={inputRef} type="text" placeholder='enter your name' />
//    <button onClick={inputHandler}>focus on inputfield</button>

//     </div>
//   )
// }

// export default App;
// ############################%%%%%%%%%%&&&&&&&&&&&&&&&&&&&&&&&&&&&&

// unControlled component =============> uncontrolled componenet are that which we acces with 
//  query selecter or dom acces 
//  controlled component are that which we controlled by useState

// here we learn uncontrolled component with useRef and querySelector

import { useRef, } from "react";

// function App() {

//     const userRef=useRef();
//     const passwordRef=passwordRef();

//  const handleForm=(event)=>{
//     event.preventDefault();
//     const user=document.querySelector("#user").value;
//     const password=document.querySelector("#password").value;

//     console.log(user,password);
//  }
//  const handleFormRef=(event)=>{
//     event.preventDefault();
//     const user=userRef.current.value;
//     const password=passwordRef.current.value;

//     console.log("handlrFormRef",user,password);
//  }
  
 
 



//   return(
//     <div>
//         <h1>UNcontrolled component</h1>
//         <form action="" onSubmit={handleForm}>
//             <input type="text"id="userRef" placeholder="enter your name" />
//             <br /><br />
//             <input type="passwordRef"id="password" placeholder="enter your password" />
//             <br /><br />
//             <button>submit</button>
//         </form>
//         <hr />
//         <h1>UNcontrolled component with useRef</h1>
//         <form action="" onSubmit={handleForm}>
//             <input type="text" ref={useRef} id="user" placeholder="enter your name" />
//             <br /><br />
//             <input type="password" ref={passwordRef}  id="password" placeholder="enter your password" />
//             <br /><br />
//             <button>submit</button>
//         </form>
//     </div>
//   )
   
// }

// export default App;

// ###########&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&
// part 42 pass function in component as props 
// 1 why we need to pass function in component as props
// 2 we will parent component and then child component
// 3 we will acces parent from its child component 
// interview question 

// import User from"./User"

// function App(){

//     const displayName=(name)=>{
//     alert(name);
//     }
//     return(
//         <div>
//             <h1>pass function in componenet as props</h1>
//             <User displayName={displayName} />
//         </div>
//     )
// }

// export default App;


// import React from 'react'

// function User({displayName}) {
//     const name="uzair";
//   return (
//       <div>
//       <button onClick={()=>displayName(name)}>display name</button>
//     </div>
//   )
// }

// export default User
// #####################################################

// ##%%&& code that write abdul zakir 
// import User from "./User";



// const displayName=(data)=>{
// alert(`Name is ${data?.name} and email is ${data}`);
// }

// function App() {

//     return(
//         <div>
//             <h1>call function component from child component </h1>
//             <User onClick={displayName} />
//         </div>
//     )
// }
// export default App;
// import { useState } from "react";

// function User({onClick}){
// const [name, setName] = useState("")
// const [email, setEmail] = useState("")

// const data ={name:name,email:email}
// const handleClick = () => {
//     onClick(data)
// }
//     return(
//         <div>
//             {/* <button>display name</button> */}

//             <div className="">
//                 <label htmlFor="name">Name</label>
//                 <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
//             </div>
//             <div className="">
//                 <label htmlFor="email">Email</label>
//                 <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
//             </div>
//             <div className="">
//                 <button onClick={handleClick}>Submit</button>
//             </div>
//         </div>
//     )
// }

// export default User;

// ###########################%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%$$$$$$$$
// $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
// @@@@@@@@@@@@ part 43 
// forwardRef in react
// whatis forwardRef==>
// forwardref before 19 version react==>
// forwardREf after 19 version 

// 
