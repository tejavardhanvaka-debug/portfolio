import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
// import ProjectDetails from "./pages/ProjectDetails";
import Contact from "./pages/Contact";
import OS from "./pages/skills/os";
import Programming from "./pages/skills/programming";
import Networking from "./pages/skills/networking";
import SecurityConcepts from "./pages/skills/security-concepts";
import Skills from "./pages/Skills";
import SOC from "./pages/skills/soc";
import EthicalHacking from "./pages/skills/ethicalHacking"
import Cryptography from "./pages/skills/cryptography"
import Pentesting from "./pages/skills/pentesting"


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#000",
            color: "#fff",
            padding: "14px 20px",
            borderRadius: "12px",
            fontSize: "14px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
          },
          success: {
            iconTheme: {
              primary: "#fff",
              secondary: "#000",
            },
          },
          error: {
            iconTheme: {
              primary: "#ff4d4d",
              secondary: "#000",
            },
          },
        }}
        containerStyle={{
          top: 80,
        }}
      />

      <Routes>
        {/* <Route path="/projects/:id" element={<ProjectDetails />} /> */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills/>}/>
        <Route path="/skills/Networking" element={<Networking />} />
        <Route path="/skills/ethicalHacking" element={<EthicalHacking />} />
        <Route path="/skills/cryptography" element={<Cryptography />} />
        <Route path="/skills/OS" element={<OS />} />
        <Route path="/skills/pentesting" element={<Pentesting />} />
        <Route path="/skills/Programming" element={<Programming />} />
        <Route path="/skills/SecurityConcepts" element={<SecurityConcepts />} />
        <Route path="/skills/soc" element={<SOC/>}/>
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;