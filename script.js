import { plus , ayirma_btn , kop_btn , bol_btn , result , num1 , num2 , qushish , ayirma , kop , bol } from "./utils.js";

plus.addEventListener("click" , ()=>{
    result.innerHTML = qushish(Number(num1.value) , Number(num2.value))
    num1.innerHTML = ``
    num2.innerHTML= ``
})

ayirma_btn.addEventListener("click" , ()=>{
    result.innerHTML = ayirma(Number(num1.value) , Number(num2.value))
      num1.innerHTML = ``
    num2.innerHTML= ``
})

kop_btn.addEventListener("click" , ()=>{
    result.innerHTML = kop(Number(num1.value) , Number(num2.value))
      num1.innerHTML = ``
    num2.innerHTML= ``
})

bol_btn.addEventListener("click" , ()=>{
    result.innerHTML = bol(Number(num1.value) , Number(num2.value))
      num1.innerHTML = ``
    num2.innerHTML= ``
})