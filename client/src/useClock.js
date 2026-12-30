import { useState, useEffect } from 'react'

// re-renders the page every 15 seconds so expiry shows without a refresh
export default function useClock(){
 const [,set]=useState(0)
 useEffect(()=>{const t=setInterval(()=>set(n=>n+1),15000);return()=>clearInterval(t)},[])
}