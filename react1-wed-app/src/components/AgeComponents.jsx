import { useState } from 'react'

function AgeComponents(){

    const [age,setAge] = useState(20)
       function add() {
    setAge(age + 1)
  }
  function Subtract() {
    setAge(age - 1)
  }
    return(
        <>
      <h2> อายุ = {age}</h2>
<button onClick={add}>เพิ่ม</button>
  <button onClick={Subtract}>ลด</button>
      
      </>
    )
}
export default AgeComponents