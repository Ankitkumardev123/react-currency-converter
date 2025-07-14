import React, { useEffect, useRef, useState } from 'react'

function Compnent({state_c,disa,refee,val,inputref,amou}) {
  const [data,setcurrency]=useState({})
  const[current1,setcurrent]=useState('')
  
  let i=0
  const populate=()=>{
     fetch("./currency_code_country_name.json")
    .then(res=>res.json()).then(res=>setcurrency(res))
  }
  useEffect(()=>{
    populate()
    
  },[])
  const handlec=()=>{

  }
  return (
    <div className='w-[90%] h-[35%]  flex flex-col  bg-white flex-wrap  rounded-xl border-[0.2rem] border-black'>
        <label className='text-[0.8rem] px-2 h[10%%] py-2  text-gray-500' htmlFor="inputcur">{state_c}</label>
        <input  ref={inputref} disabled={disa} type="text"  className='bg-transparent outline-none px-3 py-2 w-[60%] h-[50%] text-left text-black font-bold text-[1.2rem]'/>
        <div  className='w-[40%] shrink-0 h-[100%] grid justify-center'>
            <label htmlFor="options" className='text-[0.8rem]  ml-5  text-gray-500 text-right pt-2 pr-2'>Currency Type</label>
            <select ref={refee} value={val} onChange={
              handlec
            }  id="options" 
           className='options w-[100%] h-[80%]  mb-4 text-[0.7rem]  bg-gray-300 rounded-md'>
                {
                  Object.entries(data).map(([code1,name])=>(
                    
                    <option className='bg-white outline-none opacity-58' key={code1} value={code1}>{name}</option>
                  ))

                }
            </select>
        </div>
    </div>
  )
}

export default Compnent;