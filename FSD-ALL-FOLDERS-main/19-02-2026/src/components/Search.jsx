import { useState } from "react";
import './Search.css'
export default function Search(){

    const [find,setFind]=useState("");
    const name = ["Dennis","Ritchie","Paul","Frank"];

    const student = name.filter((names)=>names.toLowerCase().includes(find.toLowerCase()))

    return(
        <div>
            <h2>Demo to show</h2>
            <input type="text" 
            placeholder="Enter key to Search"
            value={find} 
            onChange={(e)=>setFind(e.target.value)}/>
            <ul>
                {student.map((names,index)=><li key={index}>{names}</li>)}
            </ul>
        </div>
    )
}