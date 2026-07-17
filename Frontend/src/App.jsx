import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Component/Header";
import Hero from "./Component/Hero";
import JobList from "./Component/JobList";
import PostJob from "./Component/PostJob";
import Footer from "./Component/Footer";
import { useState, useRef, useEffect } from "react";

function Home({ search, setSearch }) {
  const jobRef = useRef(null);

  
  useEffect(() => {
    let hash = window.location.hash;
    
    if (hash === "#jobs") {
      let jobsElement = document.getElementById("jobs");
      if (jobsElement) {
        jobsElement.scrollIntoView();
      }
    } else if (hash === "#contact") {
      let contactElement = document.getElementById("contact");
      if (contactElement) {
        contactElement.scrollIntoView();
      }
    }
  }, []);
  return (
    <>
      <section id="home">
        <Hero search={search} setSearch={setSearch} jobRef={jobRef}/>
      </section>

      <section id="jobs">
        <JobList search={search} jobRef={jobRef}/>
      </section>
    </>
  );
}

function App() {
  const [search, setSearch] = useState("");

  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route
          path="/"
          element={<Home search={search} setSearch={setSearch} />}
        />

        <Route path="/PostJob" element={<PostJob />} />
      </Routes>

      <footer id="contact">
        <Footer />
      </footer>
    </BrowserRouter>
  );
}export default App