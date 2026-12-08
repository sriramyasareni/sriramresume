"use client";
import {useEffect,useRef} from "react";
// FOLLOW TEXT: each letter chases the one before it, the first chases the cursor
export default function Follow({text}){const refs=useRef([]);
 useEffect(()=>{const m={x:0,y:0},pos=text.split("").map(()=>({x:0,y:0}));let id;
  const mv=e=>{m.x=(e.clientX/innerWidth-.5)*80;m.y=(e.clientY/innerHeight-.5)*60};addEventListener("mousemove",mv);
  const loop=()=>{pos.forEach((p,i)=>{const t=i?pos[i-1]:m;p.x+=(t.x-p.x)*.18;p.y+=(t.y-p.y)*.18;
   const el=refs.current[i];if(el)el.style.transform=`translate(${p.x}px,${p.y}px)`});id=requestAnimationFrame(loop)};loop();
  return()=>{cancelAnimationFrame(id);removeEventListener("mousemove",mv)}},[text]);
 return(<h1 className="follow">{text.split("").map((c,i)=><span key={i} ref={e=>refs.current[i]=e}>{c===" "?"\u00a0":c}</span>)}</h1>)}
