import Button from '../UI/Button';
import heroImage from '../../assets/it-cube.jpg';
const Hero = () => {
    return (
        <>
            <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
                <div className="container">
                    <div className="hero__inner">
                        <h1 className="hero-title">Карьера начинается в колледже Пескова</h1>
                        <h2 className="hero-subtitle">Обучение по современным специальностям с поддержкой трудоустройства</h2>
                        <Button href="#contacts" className="hero-button">оставить заявку</Button>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero;