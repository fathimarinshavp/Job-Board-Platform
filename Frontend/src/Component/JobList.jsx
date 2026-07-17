import { useState, useEffect,useRef } from "react";
import axios from "axios";
import "./JobList.css";


function JobList({search,jobRef}) {
  const [jobs, setJobs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const jobsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);


  useEffect(() => {
    getJobs();
  }, []);

  async function getJobs() {
    try {
      const res = await axios.get("http://localhost:1000/api/jobs");
      setJobs(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  const categories = [
    "All",
    "Development",
    "Design",
    "Marketing",
    "Sales",
    "Others",
  ];
  let filteredJobs = jobs;

  if (selectedCategory !== "All") {
    filteredJobs = filteredJobs.filter((job) => job.category === selectedCategory);
  }

  if (search !== "") {
    filteredJobs = filteredJobs.filter((job) => {
      let matchesTitle = job.title && job.title.toLowerCase().includes(search.toLowerCase());
      let matchesCompany = job.company && job.company.toLowerCase().includes(search.toLowerCase());
      
      return matchesTitle || matchesCompany;
    });
  }
  
  const lastIndex = currentPage * jobsPerPage;
  const firstIndex = lastIndex - jobsPerPage;
  const currentJobs = filteredJobs.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

 
  function getPageNumbers() {
    let pages = [];

    pages.push(1);

    if (currentPage > 3) {
      pages.push("..."); 
    }

   
    for (let i = currentPage - 1; i <= currentPage + 1; i++) {
      if (i > 1 && i < totalPages) {
        pages.push(i);
      }
    }

    if (currentPage < totalPages - 2) {
      pages.push("..."); 
    }

    if (totalPages > 1) {
      pages.push(totalPages); 
    }

    return pages;
  }

  const pageNumbers = getPageNumbers();

  return (
      
    <div className="jobs-container" ref={jobRef}>

     
      <div className="category">
        <strong>Categories: </strong>
        {categories.map((category) => (
          <button
            key={category}
            className={selectedCategory === category ? "active" : ""}
            onClick={() => {
              setSelectedCategory(category);
              setCurrentPage(1);

              jobRef.current?.scrollIntoView({behavior:"smooth",block:"start"})
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <h2>Featured Jobs</h2>

      <div className="job-grid">
        {currentJobs.length === 0 ? (
          <p>No jobs available</p>
        ) : (
          currentJobs.map((job) => (
            <div className="job-card" key={job._id}>

              <span className="tag">{job.category}</span>

              <h3>{job.title}</h3>

              <p>
                <strong>Company:</strong> {job.company}
              </p>

              <p>
                <strong>Location:</strong> {job.location}
              </p>

              <p> <strong>Description:</strong> {job.description}</p>

              <button className="apply-btn">
                Apply Now
              </button>

            </div>
          ))
        )}
      </div>

    
      {totalPages > 1 && (
        <div className="pagination">

          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
           ←
          </button>

          {pageNumbers.map((number, index) => {
            if (number === "...") {
              return <span key={index} className="pagination-dots">...</span>;
            }
            return (
              <button
                key={number}
                className={currentPage === number ? "active" : ""}
                onClick={() => setCurrentPage(number)}
              >
                {number}
              </button>
            );
          })}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            →
          </button>

        </div>
      )}
    </div>
  );
}

export default JobList;