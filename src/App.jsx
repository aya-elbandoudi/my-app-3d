import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useGLTF, OrbitControls } from '@react-three/drei'

function Model() {
  const { scene } = useGLTF('/christmas-3058.glb')
  return <primitive object={scene} />
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      
      <div style={{ width: '100%', height: '500px' }}>
        <Canvas>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Model />
          <OrbitControls />
        </Canvas>
      </div>


  
    </>
  )
}

export default App