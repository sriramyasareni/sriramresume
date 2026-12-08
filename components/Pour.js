"use client";
import {useEffect,useRef} from "react";
// POUR SCROLL: text fills with neon liquid as you scroll
export default function Pour({children}){const r=useRef();
 useEffect(()=>{const f=()=>{const b=r.current.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight-b.top)/(innerHeight*.9)));r.current.style.setProperty("--p",p*100+"%")};
  f();addEventListener("scroll",f);return()=>removeEventListener("scroll",f)},[]);
 return <p ref={r} className="pour">{children}</p>}
