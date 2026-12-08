import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/header.jsx";
import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer.jsx";
import Home from "./pages/Home";
import Etudiants from "./pages/Etudiants";
import DetailEtudiant from "./pages/DetailEtudiant";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import StudentProvider from "./context/StudentProvider";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Header></Header>
        <Navbar></Navbar>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/etudiants" element={<Etudiants />} />
          <Route path="/etudiants/:id" element={<DetailEtudiant />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer></Footer>
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;
