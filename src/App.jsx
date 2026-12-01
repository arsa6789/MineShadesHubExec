import { Sky } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
function App() {
  return(
    <>
    {/* You can add normal html nerd! <div>Outside Canvas</div> */}
    <Canvas>
      <Sky sunPosition={[100, 100, 30]}/>
    </Canvas>
    </>
  )
}

export default App
