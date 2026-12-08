"use client";
import {useState} from "react";
// BOOK FLIP: projects as pages of a 3D book
export default function Book({projects}){const [f,setF]=useState(0),n=projects.length;
 return(<div><div className="bookwrap"><div className="book" style={{transform:`translateX(${f===0?0:f>=n?100:50}%)`}}>
  {projects.map((p,i)=><div key={i} className="leaf" style={{zIndex:i<f?i:n-i,transform:`rotateY(${i<f?-180:0}deg)`}}>
   <div className="face"><h3 style={{color:"var(--cy)",fontSize:"1.8rem"}}>{p.title}</h3><p style={{margin:"1rem 0"}}>{p.desc}</p><p className="mono" style={{color:"var(--mg)"}}>{p.tech}</p></div>
   <div className="face back"><p className="mono">Project {i+1} of {n}</p><a href={p.link} style={{color:"var(--yl)"}}>View source</a></div></div>)}
 </div></div>
 <div style={{display:"flex",gap:"1rem",justifyContent:"center"}}>
  <button className="btn" onClick={()=>setF(Math.max(0,f-1))}>Previous page</button>
  <button className="btn" onClick={()=>setF(Math.min(n,f+1))}>Next page</button></div></div>)}
