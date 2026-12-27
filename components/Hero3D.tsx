'use client'
import {Canvas} from '@react-three/fiber';import {Float,OrbitControls} from '@react-three/drei'
const Cherry=({x}:{x:number})=><group position={[x,-0.5,0]}><mesh><sphereGeometry args={[0.8,48,48]}/><meshStandardMaterial color="#b3123f" roughness={0.2} metalness={0.15}/></mesh><mesh position={[-x*0.25,1.3,0]} rotation={[0,0,x*0.25]}><cylinderGeometry args={[0.04,0.04,1.8]}/><meshStandardMaterial color="#2e7d32"/></mesh></group>
export default function Hero3D(){return<Canvas camera={{position:[0,0,6]}}><ambientLight intensity={0.8}/><directionalLight position={[3,4,5]} intensity={2.2}/><Float speed={2} floatIntensity={1.5}><Cherry x={-1}/><Cherry x={1}/></Float><OrbitControls enableZoom={false} autoRotate/></Canvas>}
