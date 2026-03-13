import logo from '../../assets/vgpgk-logo.png';
import { useState } from 'react'; // это вверху файла, где другие импорты

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };
    return (
        <header className="header">
            <div className="container">
                <div className="header__inner">
                    <div className="header__logo">
                        <a href="/">
                            <img src={logo} alt="Логотип колледжа" />
                        </a>
                    </div>
                    <nav className="header__nav">
                        <ul className="nav__list">
                            <li><a href="#hero">Главная</a></li>
                            <li><a href="#about">О нас</a></li>
                            <li><a href="#gallery">Галерея</a></li>
                            <li><a href="#contacts">Контакты</a></li>
                        </ul>
                    </nav>
                </div>

                <div className="header__inner-mobile">
                    <div className="header__logo">
                        <a href="/">
                            <img src={logo} alt="Логотип колледжа" />
                        </a>
                    </div>
                    <button className="burger" onClick={toggleMenu}>
                        <span className={`burger-line ${isMenuOpen ? 'open' : ''}`}></span>
                        <span className={`burger-line ${isMenuOpen ? 'open' : ''}`}></span>
                        <span className={`burger-line ${isMenuOpen ? 'open' : ''}`}></span>
                    </button>
                    <nav className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
                        <ul className="mobile-nav__list">
                            <li><a href="#hero" >Главная</a></li>
                            <li><a href="#about" >О нас</a></li>
                            <li><a href="#gallery" >Галерея</a></li>
                            <li><a href="#contacts" >Контакты</a></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    )
}

export default Header;

