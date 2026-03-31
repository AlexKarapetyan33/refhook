import { useRef } from "react"
import { Home } from "./componenets/Home/Home"
import { About } from "./componenets/About/About"
import { Nav } from "./componenets/Nav/Nav"

export function App() {

  const homeRef = useRef(null)
  const aboutRef = useRef(null)

  const scroll = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Nav homeRef={homeRef} aboutRef={aboutRef} scroll={scroll}/>
      <Home homeRef={homeRef}/>
      <About aboutRef={aboutRef}/>
    </>
  )
}


