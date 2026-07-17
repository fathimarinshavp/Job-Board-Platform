import './Header.css'
import { FaBriefcase } from "react-icons/fa";
import { Link } from "react-scroll";
import { Link as RouterLink } from "react-router-dom";

function Header() {
    return(
        <>
        <header className='header-main'>
      
      <div className='logo'>
       <span className='logo-icon'> <FaBriefcase size={30} /></span>
        <h2>JobBoard</h2>
      </div>

      <nav className='nav'>
  <a href="/#home">Home</a>
  <a href="/#jobs">Jobs</a>
  <a href="/#contact">Contact</a>
      </nav>

      <RouterLink to="/PostJob">
        <button className='header-btn'>Post a Job</button>
      </RouterLink>
        </header>
        </>
    )
}
export default Header




