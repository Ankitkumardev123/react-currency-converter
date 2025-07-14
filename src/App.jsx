import React, { use, useCallback, useEffect, useRef, useState } from 'react'
import Compnent from './compnent'
import Usecurrencyfetch from '../currencyfetch'
function App() {
  const slect=useRef(null)
  const slect1=useRef(null)
  const input1=useRef(null)
  const input2=useRef(null)
  const[converted,setconver]=useState('')
  const[val1,setval1]=useState('USD')
  const[val2,setval2]=useState('INR')
  const[cur1,setcur1]=useState("USD")
  const[cur2,setcur2]=useState("INR")
  useEffect(()=>{
    let selector=document.querySelectorAll(".options") 
    selector[0].addEventListener("change",()=>{ 

        setcur1(selector[0].value)
        setval1(selector[0].value)
    })
    selector[1].addEventListener("change",()=>{
        setcur2(selector[1].value)
        setval2(selector[1].value)
    })
  },[])
  const convert=async ()=>{
      let result= await Usecurrencyfetch(val1,val2,input1.current.value)
      input2.current.value=await result
      
      
  }   
  return (
    <div className="main flex gap-4 flex-col w-[30rem] h-[18rem] rounded-xl py-2 justify-center place-items-center  bg-white bg-opacity-50 border-[0.2rem] border-gray-500">
      <Compnent inputref={input1} val={val1} disa={false} functions={setval1} state_c={'FROM'} refee={slect}  />
      <button onClick={()=>{
       
        setval1(val2)
        setval2(val1)
        setcur1(cur2)
        setcur2(cur1)
        convert()
      }} className='swap text-[1rem] p-1 rounded-md h-[2rem] w-[4rem] border-[0.1rem] border-gray-5 absolute top-[50%] left-[50%] text-white z-30 font-medium bg-blue-700'>SWAP</button>
       <Compnent  inputref={input2} val={val2} d={true} functions={setval2} refee={slect1} state_c={'TO'} disa={true} />
      <button onClick={convert} className="b w-[90%] h-[20%] bg-blue-800 text-white rounded-sm font-mono text-[1.4rem]">Convert {cur1} to {cur2}</button>
    </div>
  )
}

export default App;