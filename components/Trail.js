"use client";
import {useRef} from "react";
// PHOTO TRAIL: cards spawn behind the cursor. Replace gradients with your photos: put files in /public/photos and set `imgs`
const imgs=[]; // e.g. ["/photos/1.jpg","/photos/2.jpg"]
export default function Trail({labels}){const box=useRef(),last=useRef({x:0,y:0}),n=useRef(0);
 const mv=e=>{const b=box.current.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
  if(Math.hypot(x-last.current.x,y-last.current.y)<90)return;last.current={x,y};
  const d=document.createElement("div");d.className="tr";d.style.left=x+"px";d.style.top=y+"px";d.style.setProperty("--r",(Math.random()*30-15)+"deg");
  const i=n.current++;if(imgs.length)d.style.background=`url(${imgs[i%imgs.length]}) center/cover`;
  else{d.style.background=`linear-gradient(${i*47}deg,#00f5e1,#ff2bd6)`;d.textContent=labels[i%labels.length]}
  box.current.appendChild(d);setTimeout(()=>d.remove(),900)};
 return <div ref={box} className="trail" onMouseMove={mv}><h2 style={{pointerEvents:"none"}}>Move your cursor</h2></div>}
