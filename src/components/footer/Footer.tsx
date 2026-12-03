import logo from '../../assets/img/logo_dalia.png'
import './Footer.css';

export default function Footer() {
    return (
        <footer>
            <div className="footer_container">
                <nav className="footer_nav">
                    <a href="">Quem somos</a>
                    <a href="">Contato</a>
                </nav>
                <img src={logo} alt="logo" className="logo dalia" />
                <nav className="footer_nav">
                    <a href="https://www.instagram.com">Instagram</a>
                    <a href="https://facebook.com">Facebook</a>
                </nav>
            </div>
        </footer>

    );
}