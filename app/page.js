"use client";
import dynamic from "next/dynamic";
import {useEffect,useState} from "react";
import {profile as P} from "../data/profile";
import Follow from "../components/Follow";import Shatter from "../components/Shatter";import Pour from "../components/Pour";
import Ripple from "../components/Ripple";import Trail from "../components/Trail";import Book from "../components/Book";import Contact from "../components/Contact";
const Scene=dynamic(()=>import("../components/Scene"),{ssr:false});
export default function Home(){
 const [light,setLight]=useState(false),[projects,setProjects]=useState(P.projects);
 // SUNSET SCROLL: sets --s (0..1) as you scroll; CSS recolors the sky
 useEffect(()=>{const f=()=>document.body.style.setProperty("--s",scrollY/Math.max(1,document.body.scrollHeight-innerHeight));f();addEventListener("scroll",f);return()=>removeEventListener("scroll",f)},[]);
 useEffect(()=>{if(!light)return;const m=e=>{document.body.style.setProperty("--x",e.clientX+"px");document.body.style.setProperty("--y",e.clientY+"px")};addEventListener("mousemove",m);return()=>removeEventListener("mousemove",m)},[light]);
 useEffect(()=>{fetch(process.env.NEXT_PUBLIC_API_URL+"/api/projects").then(r=>r.json()).then(setProjects).catch(()=>{})},[]); // Java backend, falls back to local data
 return(<main>
  <Scene/><div className="sunset"/>{light&&<div className="flash"/>}
  <nav className="mono"><a href="#hero">home</a><a href="#about">about</a><a href="#work">work</a><a href="#water">play</a><a href="#contact">contact</a>
   <button className="btn" onClick={()=>setLight(!light)}>{light?"Lights on":"Flashlight mode"}</button></nav>
  <section id="hero" style={{display:"grid",alignContent:"center"}}><Follow text={P.name}/><p className="mono" style={{fontSize:"1.4rem",color:"var(--cy)"}}>{P.role} — {P.tagline}</p></section>
  <section id="about"><h2>About</h2><Pour>I design Java services that stay fast under load and calm in production.</Pour>
   <Shatter><h3>Skills (click to shatter)</h3><div className="chips">{P.skills.map(s=><span key={s}>{s}</span>)}</div></Shatter></section>
  <section id="work"><h2>Projects</h2><Book projects={projects}/></section>
  <section id="water"><h2>Pond</h2><Ripple/><Trail labels={projects.map(p=>p.title)}/></section>
  <section id="contact"><h2>Contact</h2><Contact email={P.email}/>
   <p className="mono" style={{marginTop:"2rem"}}><a href={P.github} style={{color:"var(--cy)"}}>GitHub</a> · <a href={P.linkedin} style={{color:"var(--cy)"}}>LinkedIn</a></p></section>
 </main>)}
