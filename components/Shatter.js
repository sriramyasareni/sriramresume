"use client";
import {useState} from "react";
// GLASS SHATTER: click the card, it breaks into triangular shards
const cols=5,rows=3;const tris=[];
for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x0=c/cols*100,x1=(c+1)/cols*100,y0=r/rows*100,y1=(r+1)/rows*100;
 tris.push(`polygon(${x0}% ${y0}%,${x1}% ${y0}%,${x0}% ${y1}%)`,`polygon(${x1}% ${y0}%,${x1}% ${y1}%,${x0}% ${y1}%)`)}
export default function Shatter({children}){const [b,setB]=useState(false);
 const go=()=>{if(b)return;setB(true);setTimeout(()=>setB(false),2200)};
 return(<div className="shatter glass" onClick={go} title="Click to shatter">
  <div style={{opacity:b?0:1,transition:".3s"}}>{children}</div>
  {b&&tris.map((t,i)=><div key={i} className="shard" style={{clipPath:t,"--dx":`${(Math.random()-.5)*500}px`,"--r":`${(Math.random()-.5)*200}deg`,animationDelay:`${Math.random()*.2}s`}}/>)}</div>)}
