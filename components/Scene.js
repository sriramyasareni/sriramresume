"use client";
import {Canvas,useFrame} from "@react-three/fiber";
import {Float} from "@react-three/drei";
import {useRef} from "react";
// SILK PAGE: flowing silk shader behind everything
const vert="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";
const frag=`varying vec2 v;uniform float t;void main(){vec2 p=v*5.;for(float i=1.;i<6.;i++){p.x+=.45/i*sin(i*p.y+t+.3*i);p.y+=.45/i*sin(i*p.x+t*.8+.3*i);}
float s=.5+.5*sin(p.x+p.y);vec3 c=mix(vec3(.02,0.,.09),vec3(0.,.9,.85),s*s*.4)+vec3(.8,0.,.6)*pow(1.-s,5.)*.45;gl_FragColor=vec4(c,1.);}`;
function Silk(){const m=useRef();useFrame(({clock})=>{m.current.uniforms.t.value=clock.elapsedTime*.5});
 return(<mesh position={[0,0,-6]} scale={[34,20,1]}><planeGeometry/><shaderMaterial ref={m} vertexShader={vert} fragmentShader={frag} uniforms={{t:{value:0}}}/></mesh>)}
function Core(){const r=useRef(),g=useRef();
 useFrame(({pointer,clock})=>{r.current.rotation.x=clock.elapsedTime*.2+pointer.y*.5;r.current.rotation.y=clock.elapsedTime*.3+pointer.x*.5;
  g.current.position.y=-(typeof window!=="undefined"?window.scrollY/window.innerHeight:0)*1.5});
 return(<group ref={g}><Float speed={2} floatIntensity={1.5}><group ref={r}>
  <mesh><icosahedronGeometry args={[1.6,1]}/><meshBasicMaterial color="#00f5e1" wireframe/></mesh>
  <mesh scale={.8}><octahedronGeometry args={[1.6,0]}/><meshBasicMaterial color="#ff2bd6" wireframe/></mesh></group></Float></group>)}
export default function Scene(){return(<div className="canvas"><Canvas camera={{position:[0,0,6],fov:55}}><Silk/><Core/></Canvas></div>)}
