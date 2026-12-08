import React, {useState, useEffect} from 'react'

// first we will make the functional compoennt of age 
function AgeDisplay({age}){
    const [currentAge, setCurrentAge]= useState(age)
    const [inputAge, setInputAge]= useState("")

    // now we will sync if the parents updates the age prop
    useEffect(()=>{
        setCurrentAge(age);
    },[age]);

    useEffect(()=>{
        document.title = `Age: ${currentAge}`;
    },[currentAge])

    // now we have to handle the update age onthe buttonclcik
    const handleUpdate = ()=>{
        if(inputAge.trim()!==""){
            setCurrentAge(Number(age))
            setInputAge("")
        }
    }

    return (
        <div>
            <h1>Age:{currentAge}</h1>
            <input
                type='number'
                placeholder='Enter new age'
                value={inputAge}
                onChange={(e)=>setInputAge(e.target.value)}
            ></input>

            <button onClick={handleUpdate}>
                update age
            </button>
        </div>
    )

}

export default function App(){
    return <AgeDisplay age={20}/>
}