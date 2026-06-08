import "../styles/Footer.css";
import {
    FaLinkedin,
    FaGithub,
    FaInstagram,
} from "react-icons/fa";

import {
    MdEmail,
} from "react-icons/md";
import { Link } from "react-router-dom";
function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div>
                    <h2>VILORA</h2>

                    <p>
                        Modern Shopping Experience
                        with React, GSAP and
                        Framer Motion.
                    </p>
                </div>

                <div>
                    <h3>Quick Links</h3>

                    <ul className="footer-links">
                        <li>
                            <Link to="/">Home</Link>
                        </li>

                        <li>
                            <Link to="/products">
                                Products
                            </Link>
                        </li>

                        <li>
                            <Link to="/cart">
                                Cart
                            </Link>
                        </li>

                        <li>
                            <Link to="/wishlist">
                                Wishlist
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3>Follow Us</h3>

                    <div className="socials">

                        <a
                            href="www.linkedin.com/in/rajsingh0105"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaLinkedin />
                        </a>

                        <a
                            href="https://github.com/rajsingh52004"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaGithub />
                        </a>

                        <a
                            href="https://instagram.com/_raj510"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaInstagram />
                        </a>

                        <a
                            href="mailto:rajsingh2781979@gmail.com"
                        >
                            <MdEmail />
                        </a>

                    </div>
                </div>
            </div>

            <div className="copyright">
                © 2026 VILORA. All Rights Reserved.
            </div>
        </footer>
    );
}

export default Footer;