"use client";
import {useState} from "react";
// LIQUID GLASS: refractive glass card (uses #liquid SVG filter) + contact form -> Java API
export default function Contact({email}){const [s,setS]=useState("");
 const send=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));setS("Sending…");
  try{const r=await fetch(process.env.NEXT_PUBLIC_API_URL+"/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});
   setS(r.ok?"Message sent.":"Server rejected the message.");if(r.ok)e.target.reset()}catch{setS(`API offline. Email me at ${email}`)}};
 return(<div style={{position:"relative"}}><div style={{position:"absolute",inset:0,borderRadius:36,backdropFilter:"url(#liquid) blur(6px)",pointerEvents:"none"}}/>
  <form className="liquid" onSubmit={send}><h3>Send a message</h3>
   <input name="name" placeholder="Your name" required/><input name="email" type="email" placeholder="Your email" required/>
   <textarea name="message" rows="4" placeholder="Message" required/><button className="btn" style={{borderRadius:99}}>Send message</button><p className="mono" style={{marginTop:".8rem"}}>{s}</p></form></div>)}
