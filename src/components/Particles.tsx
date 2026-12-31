"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function Studio(){
  const {gl,scene}=useThree();
  useEffect(()=>{const g=new THREE.PMREMGenerator(gl),t=g.fromScene(new RoomEnvironment(),0.04).texture;scene.environment=t;return()=>{t.dispose();g.dispose()}},[gl,scene]);
  return null;
}
function World({count,still,small}:{count:number;still:boolean;small:boolean}){
  const art=useRef<THREE.Group>(null),dust=useRef<THREE.Points>(null),m=useRef({x:0,y:0});
  const pos=useMemo(()=>Float32Array.from({length:count*3},(_,i)=>(Math.random()-0.5)*[16,10,8][i%3]),[count]);
  useEffect(()=>{const f=(e:PointerEvent)=>{m.current={x:e.clientX/innerWidth-.5,y:e.clientY/innerHeight-.5}};addEventListener("pointermove",f);return()=>removeEventListener("pointermove",f)},[]);
  useFrame(({clock},dt)=>{
    const a=art.current,d=dust.current;if(!a||!d||still)return;
    const t=clock.elapsedTime,k=Math.min(scrollY/innerHeight,1),page=scrollY/innerHeight,e=1-Math.pow(.01,dt);
    a.rotation.x+=(t*.12+page*.5+m.current.y*.5-a.rotation.x)*e;
    a.rotation.y+=(t*.18+m.current.x*.8-a.rotation.y)*e;
    a.position.x+=((small?0:1.9-k*4.6+(page>2?7.4:0)*Math.min(page-2,1))-a.position.x)*e;
    const show=Math.min(Math.max((k-.15)/.6,0),1);a.visible=show>0;a.scale.setScalar((small?.6:.85)*show);
    d.rotation.y=t*.015+m.current.x*.08;d.position.y=(page*.12)%1+m.current.y*-.2;
  });
  return <>
    <group ref={art} visible={false} position={[small?0:1.9,small?.8:0,0]} scale={small?.6:1}>
      <mesh><torusKnotGeometry args={[1.15,.36,small?128:256,32,2,3]}/><meshPhysicalMaterial color="#c9cbd1" metalness={1} roughness={.22} clearcoat={1} envMapIntensity={1.1}/></mesh>
      <mesh rotation={[1.2,.3,0]}><torusGeometry args={[2.15,.018,8,128]}/><meshStandardMaterial color="#e8e9ee" metalness={1} roughness={.15}/></mesh>
    </group>
    <points ref={dust}><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos,3]}/></bufferGeometry><pointsMaterial color="#d7d9df" size={.022} transparent opacity={.55} depthWrite={false}/></points>
    <directionalLight position={[4,3,5]} intensity={2}/>
  </>;
}
export default function Particles(){
  const small=innerWidth<768,still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  return <Canvas camera={{position:[0,0,6],fov:50}} dpr={[1,1.5]} frameloop={still?"demand":"always"}><Studio/><World count={small?900:2200} still={still} small={small}/></Canvas>;
}
