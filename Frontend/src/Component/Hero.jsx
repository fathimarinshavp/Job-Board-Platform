
import './Hero.css'
import img from '../assets/job.png'
import { useState } from 'react';


function Hero({ setSearch, jobRef }) {

  
    const [inputValue, setInputValue] = useState("")

    function handleSearch() {
        setSearch(inputValue)  

        
        if (jobRef.current) {
            jobRef.current.scrollIntoView({ behavior: "smooth", block: "start" })
        }
    }

    return (
        <>
            <section className="hero-sctn">
                <div className="hero-main">
                    <h2>Find Your Dream Job</h2>
                    <p>Explore thousands of job opportunities from top companies and <br />take the next step in your career.</p>

          <div className="search-wrap">
                      <input
                            type="text"
                            placeholder='Search Jobs or Companies ...'
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                        />
                       <button onClick={handleSearch} className="search-btn">
                            Search Jobs
                        </button>
                    </div>

         <div className="hero-stats">
                        <div className="stat">
                            <h3>12,000+</h3>
                            <p>Live Jobs</p>
                        </div>
                 <div className="stat">
                            <h3>5,200+</h3>
                            <p>Companies</p>
                        </div>
                        <div className="stat">
                           <h3>3,800+</h3>
                            <p>Candidates Hired</p>
                        </div>
                    </div>
                </div>

                <div className="hero-img">
                    <img src={img} alt="" />
                </div>
            </section>
        </>
    )
}
export default Hero
