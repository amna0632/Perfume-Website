import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { FaTiktok, FaLinkedin, FaTwitter } from "react-icons/fa";

export const Footer = () => {
  return (
    <Wrapper>
      {/* Short Summary Section */}
      <section className="short-summary">
        <div className="grid grid-two-column">
          <div>
            <h3>Ready to get Started ?</h3>
            <h3>Talk to us Today </h3>
          </div>

          <div>
            <button className="btn hireme-btn">
              <NavLink to="/">Get Ready</NavLink>
            </button>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer>
        <div className="container grid grid-four-column">
          <div className="footer-about">
            <h3>Modéline Styling</h3>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
          </div>

          <div className="footer-subscribe">
            <h3>Subscribe to get important updates</h3>
            <form action="#">
              <input type="email" placeholder="Enter Your E-mail" name="email" />
              <button type="submit">SUBSCRIBE</button>
            </form>
          </div>

          <div className="footer-social">
            <h3>Follow Us</h3>
            <div className="footer-social--icons">
              <a href="https://www.tiktok.com/@dont_disturb28">
                <FaTiktok className="icon" />
              </a>
              <a href="https://www.linkedin.com">
                <FaLinkedin className="icon" />
              </a>
              <a href="https://www.twitter.com">
                <FaTwitter className="icon" />
              </a>
            </div>
          </div>

          <div className="footer-contact">
            <h3>Call Us</h3>
            <h4>+92 3012468434</h4>
          </div>
        </div>

        <div className="footer-bottom--section">
          <div className="flex last-section--footer">
            <p>
              @{new Date().getFullYear()} Amna Khan developed The Aura  website
            </p>
            <div className="footer-policy">
              <p>PRIVACY POLICY</p>
              <h4>TERMS & CONDITIONS</h4>
            </div>
          </div>
        </div>
      </footer>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  /* ===== SHORT SUMMARY ===== */
  .short-summary {
    background: #ff6f61;
    padding: 60px 20px;
    color: white;
    text-align: center;
  }

  .short-summary h3 {
    font-size: 28px;
    margin: 5px 0;
  }

  .short-summary .btn {
    margin-top: 20px;
    background: white;
    color: #ff6f61;
    padding: 12px 30px;
    border: none;
    border-radius: 30px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s ease;
  }

  .short-summary .btn:hover {
    background: #ff4f4f;
    color: white;
  }

  .short-summary .btn a {
    color: inherit;
    text-decoration: none;
  }

  /* ===== FOOTER MAIN ===== */
  footer {
    background: #222;
    color: #fff;
    padding: 60px 20px 40px 20px;
  }

  .footer-about h3,
  .footer-subscribe h3,
  .footer-social h3,
  .footer-contact h3 {
    font-size: 20px;
    margin-bottom: 15px;
    color: #ff6f61;
  }

  .footer-about p {
    font-size: 16px;
    line-height: 1.8;
    color: #ccc;
  }

  /* Subscribe form */
  .footer-subscribe form {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .footer-subscribe input {
    flex: 1;
    padding: 10px 15px;
    border-radius: 30px;
    border: none;
    outline: none;
    font-size: 16px;
  }

  .footer-subscribe button {
    background: #ff6f61;
    color: white;
    border: none;
    padding: 10px 25px;
    border-radius: 30px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s ease;
  }

  .footer-subscribe button:hover {
    background: #ff4f4f;
  }

  /* Social icons */
  .footer-social--icons {
    display: flex;
    gap: 15px;
    margin-top: 10px;
  }

  .footer-social--icons a {
    font-size: 24px;
    color: #fff;
    transition: 0.3s ease;
  }

  .footer-social--icons a:hover {
    color: #ff6f61;
  }

  /* Contact */
  .footer-contact h4 {
    font-size: 18px;
    margin-top: 8px;
    color: #ccc;
  }

  /* Footer bottom */
  .footer-bottom--section {
    border-top: 1px solid #444;
    margin-top: 40px;
    padding-top: 20px;
  }

  .last-section--footer {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 15px;
    font-size: 14px;
    color: #ccc;
  }

  .footer-policy p,
  .footer-policy h4 {
    margin: 0;
    margin-left: 20px;
    cursor: pointer;
    transition: 0.3s;
  }

  .footer-policy p:hover,
  .footer-policy h4:hover {
    color: #ff6f61;
  }

  /* ===== GRID SYSTEM ===== */
  .grid {
    display: grid;
    gap: 30px;
  }

  .grid-two-column {
    grid-template-columns: repeat(2, 1fr);
    align-items: center;
  }

  .grid-four-column {
    grid-template-columns: repeat(4, 1fr);
    align-items: flex-start;
  }

  /* ===== RESPONSIVE ===== */
  @media (max-width: 992px) {
    .grid-two-column {
      grid-template-columns: 1fr;
      text-align: center;
    }

    .grid-four-column {
      grid-template-columns: 1fr 1fr;
      text-align: center;
    }

    .footer-policy {
      margin-top: 10px;
    }
  }

  @media (max-width: 576px) {
    .grid-four-column {
      grid-template-columns: 1fr;
    }

    .short-summary h3 {
      font-size: 22px;
    }

    .short-summary .btn {
      padding: 10px 20px;
      font-size: 14px;
    }
  }
`;

export default Footer;