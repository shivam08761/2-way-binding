import React, { useState } from 'react'

const App = () => {


      const [todos, settodos] = useState([
        {
          id: 1,
          title: "kaam kr le",
          iscompleted: false
        }
      ])


      const [title,settitle] = useState("");
      const [iscompleted,setiscompleted] = useState(false);
      const [gender,setgender] = useState("male");
      const [city,setcity] = useState("mumbai");



  return (
    <div>
         <h1>Create Tasks</h1>
            <form >
                <input onChange={(e)=>settitle((e.target.value))} value={title} type="text" placeholder="title"/>
                <br/>
                <input checked={iscompleted} onChange={(e)=>setiscompleted(e.target.checked)}  type="checkbox" />Completed
                <br/>
                <br />
                <input value="male" onChange={(e)=>setgender(e.target.value)} checked= {gender  == "male" && true}  type="radio" />male

                <br/>
                                <br/>

                                  <input value="female" onChange={(e)=>setgender(e.target.value)} checked= {gender  == "female" && true} type="radio" />female

                               <br />
                              <br/>

                              <select value = {city} onChange = {(e)=>setcity(e.target.value)}>
                                     <option value= "mumbai">Mumbai</option>
                                     <option value="delhi">Delhi</option>
                                     <option value="agra">Agra</option>  
                                    



                              </select>
                              
                               <br/>
                                     <br/>

                <button >create todo</button>
            </form>
    </div>
  )
}

export default App
