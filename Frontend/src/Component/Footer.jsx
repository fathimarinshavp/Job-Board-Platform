import './Footer.css'
function Footer() {
    return(
        <>
      <footer className="footer">
  <div className="footer-container">

    <div className="footer-logo">
      <h2>JobHunt</h2>
      <p>
        Helping job seekers find the right opportunities and employers
        discover top talent.
      </p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>
      <a href="/">Home</a>
      <a href="/#jobs">Browse Jobs</a>
      <a href="/PostJob">Post a Job</a>
      <a href="/about">About</a>
    </div>

    <div className="footer-contact">
      <h3>Contact</h3>
      <p>Email: support@jobhunt.com</p>
      <p>Phone: +91 XXXXX XXXXX</p>
      <p>Kerala, India</p>
    </div>

  </div>

  <hr />

  <p className="footer-copy">
    © 2026 JobHunt. All Rights Reserved.
  </p>
</footer>
        </>
    )
}
export default Footer