import {Routes,Route} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Research from "./pages/Research";
import Patents from "./pages/Patents";
import Others from "./pages/Others";
import Contact from "./pages/Contact";

export default function App(){
  return(
    <div>
      <Navbar/>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/research" element={<Research/>}/>
          <Route path="/patents" element={<Patents/>}/>
          <Route path="/others" element={<Others/>}/>
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
      </main>
    </div>
  );
}
