"use client"

import { useEffect, useState } from "react"

function BluredCountdown() {

    const [count,setCount]=useState<number>(0);
    const [blurLevel,setBlurLevel]=useState<number>(15);

    useEffect(()=>{
        if(count===100){
            return}
        const intervalId=setInterval(()=>{
            setCount(count+1)
            setBlurLevel(blurLevel-0.15)
        },30)
        return ()=>clearInterval(intervalId);
    },[count])
            

  return (
    <div className={'flex w-full h-full absolute z-20 items-center justify-center'} style={{backdropFilter:`blur(${blurLevel}px)`}}>
        <h1 className="text-6xl text-center text-white" style={{opacity:`${blurLevel/15}`}}>{count}%</h1>
      </div>
  )
}

export default BluredCountdown
