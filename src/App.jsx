import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Blog from "./components/Blog";
import Footer from "./components/Footer";
function App() {
return <>
<Header />
<Hero/>
<Blog/>
<Footer/>
</>

}
export default App;