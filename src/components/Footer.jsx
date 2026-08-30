function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <h4>Maloti Cabs</h4>
            <p style={{ maxWidth: '32ch', fontSize: '0.92rem' }}>
              Local drivers who know every pass, plateau and pothole in the
              Mountain Kingdom. Booked by phone, ready in minutes.
            </p>
          </div>
          <div>
            <h4>Routes</h4>
            <ul>
              <li>Maseru city rides</li>
              <li>Moshoeshoe I Airport</li>
              <li>Mountain &amp; village routes</li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+26622345678">+266 63311757</a></li>
              <li><a href="mailto:book@malotcabs.co.ls">book@malotcabs.co.ls</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>&copy; {year} Maloti Cabs. All rights reserved.</span>
          <span>Maseru, Lesotho</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
