import { useState } from "react";

async function Usecurrencyfetch(from,to,amount) {
try{
let temp=await fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`);
let data= await temp.json();

return data.rates[to]
}
catch{
    alert("some error!")
}
 
}

export default Usecurrencyfetch;