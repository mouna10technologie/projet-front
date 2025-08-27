import "./Footer.css";
function Footer() {
  return (
    <>
      <footer class="modern-footer">
        <div class="footer-container">
          <div class="footer-about">
            <h3>À propos</h3>
            <p>Avoir un travail qui est un droit pour chaque pesonne</p>
          </div>

          <div class="footer-links">
            <h3>Liens utiles</h3>
            <ul>
              <li>
                <a href="/a-propos">À propos</a>
              </li>
              <li>
                <a href="/services">Services</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
              <li>
                <a href="/faq">FAQ</a>
              </li>
            </ul>
          </div>

          <div class="footer-social">
            <h3>Suivez-nous</h3>
            <div class="social-icons">
              <a href="#">
                <i class="fab fa-facebook-f"></i>
              </a>
              <a href="#">
                <i class="fab fa-twitter"></i>
              </a>
              <a href="#">
                <i class="fab fa-linkedin-in"></i>
              </a>
              <a href="#">
                <i class="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          <div class="footer-newsletter">
            <h3>Newsletter</h3>
            <form>
              <input type="email" placeholder="Votre email" />
              <button type="submit">S'abonner</button>
            </form>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© 2025 MonSiteWeb. Tous droits réservés.</p>
        </div>
      </footer>
    </>
  );
}
export default Footer;
