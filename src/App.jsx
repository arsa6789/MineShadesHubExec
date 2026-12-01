import { Sky } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import {Ground} from "./components/Ground.jsx"
import { Physics } from "@react-three/cannon"
function App() {
  return(
    <>
    {/* You can add normal html nerd! <div>Outside Canvas</div> */}
    <Canvas>
      <Sky sunPosition={[100, 100, 30]}/>
      <ambientLight intensity={0.5}/>
      <Physics>
        <Ground/>
      </Physics>
    </Canvas>
    </>
  )
}

export default App
