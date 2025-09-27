"use client"
import {useState} from "react";

export default function Counter({user}) {
    const [count, setCounter] = useState(0);

    console.log(user);
    

    return <button onClick={() => setCounter((c) => c + 1)}>{count}</button>
}