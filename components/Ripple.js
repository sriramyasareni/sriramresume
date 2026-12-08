"use client";
import {useEffect,useRef} from "react";
// POND RIPPLE: click or move across the water
export default function Ripple(){const c=useRef();
 useEffect(()=>{const cv=c.current,x=cv.getContext("2d"),rs=[];let id,last=0;
  const size=()=>{cv.width=cv.clientWidth;cv.height=cv.clientHeight};size();addEventListener("resize",size);
  const add=(e,s=1)=>{const b=cv.getBoundingClientRect();rs.push({x:e.clientX-b.left,y:e.clientY-b.top,r:0,s})};
  const click=e=>add(e,1.6),move=e=>{if(Date.now()-last>120){last=Date.now();add(e,.6)}};
  cv.addEventListener("click",click);cv.addEventListener("mousemove",move);
  const loop=()=>{x.clearRect(0,0,cv.width,cv.height);
   for(let i=rs.length-1;i>=0;i--){const q=rs[i];q.r+=2.2*q.s;const a=1-q.r/(260*q.s);if(a<=0){rs.splice(i,1);continue}
    for(let k=0;k<3;k++){x.beginPath();x.arc(q.x,q.y,Math.max(0,q.r-k*14),0,7);x.strokeStyle=k%2?`rgba(255,43,214,${a})`:`rgba(0,245,225,${a})`;x.lineWidth=2;x.stroke()}}
   id=requestAnimationFrame(loop)};loop();
  return()=>{cancelAnimationFrame(id);removeEventListener("resize",size)}},[]);
 return <div className="ripple"><canvas ref={c}/></div>}
