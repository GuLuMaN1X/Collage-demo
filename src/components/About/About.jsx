import ProgrammerImg from '../../assets/sbo.png';
import RadioImg from '../../assets/радиоэлектроника.jpg';
import EconomicImg from '../../assets/экономика.jpg';
import SocrobImg from '../../assets/социальнаяраб.jpg';
import Tilt from 'react-parallax-tilt';
import { useState, useEffect } from 'react';
const About = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkWidth = () => {
            setIsMobile(window.innerWidth <= 650);
        };

        checkWidth(); // при монтировании
        window.addEventListener('resize', checkWidth);

        return () => window.removeEventListener('resize', checkWidth);
    }, []);
    return (
        <>
            <section className="about">
                <div className="container">
                    <div className="about__inner">
                        <h2 className="about-title">О колледже</h2>
                        <div className="about-info">
                            <div className="about-info-top">
                                <div className="about-info-item">
                                    {isMobile ? (
                                        // короткий текст для мобилок
                                        <p>Колледж носит имя Василия Пескова — журналиста, писателя, натуралиста.</p>
                                    ) : (
                                        // полный текст
                                        <p>Колледж носит имя Василия Пескова — журналиста, писателя, натуралиста. Сохраняем его принципы: внимание к деталям, честность, связь с родным краем.</p>
                                    )}
                                </div>
                                <div className="about-info-item">
                                    {isMobile ? (
                                        // короткий текст для мобилок
                                        <p>Четыре отделения: ИТ, радиоэлектроника, экономика, социальная работа.</p>
                                    ) : (
                                        // полный текст
                                        <p>Четыре отделения: ИТ, радиоэлектроника, экономика, социальная работа. Практико-ориентированное обучение для реальных задач рынка труда.</p>
                                    )}
                                </div>
                                 <div className="about-info-item">
                                    {isMobile ? (
                                        // короткий текст для мобилок
                                        <p>Сегодня это современное образовательное учреждение</p>
                                    ) : (
                                        // полный текст
                                        <p>Сегодня это современное обряазовательное учреждение с цифровыми лабораториями и партнёрствами с предприятиями Воронежа.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="about-directions">
                            <div className="about-cards-container">
                                <Tilt tiltMaxAngleX={8}
                                    tiltMaxAngleY={8}
                                    scale={1.02}
                                    glareEnable={true}
                                    glareMaxOpacity={0.2}>
                                    <div className="about-card">
                                        <img src={ProgrammerImg} alt="направление" />
                                        <div className="card-content">
                                            <h3>Информационные технологии и безопасность</h3>
                                            <p>Программисты, сетевики, тестировщики</p>
                                        </div>
                                    </div>
                                </Tilt>
                                <Tilt tiltMaxAngleX={8}
                                    tiltMaxAngleY={8}
                                    scale={1.02}
                                    glareEnable={true}
                                    glareMaxOpacity={0.2}>
                                    <div className="about-card">
                                        <img src={RadioImg} alt="направление" />
                                        <div className="card-content">
                                            <h3>Радиоэлектроника</h3>
                                            <p>Сборка, настройка, ремонт электроники</p>
                                        </div>
                                    </div>
                                </Tilt>
                                <Tilt tiltMaxAngleX={8}
                                    tiltMaxAngleY={8}
                                    scale={1.02}
                                    glareEnable={true}
                                    glareMaxOpacity={0.2}>
                                    <div className="about-card">
                                        <img src={EconomicImg} alt="направление" />
                                        <div className="card-content">
                                            <h3>Экономика и сервис</h3>
                                            <p>Гостиницы, туризм, бухгалтерия, логистика</p>
                                        </div>
                                    </div>
                                </Tilt>
                                <Tilt tiltMaxAngleX={8}
                                    tiltMaxAngleY={8}
                                    scale={1.02}
                                    glareEnable={true}
                                    glareMaxOpacity={0.2}>
                                    <div className="about-card">
                                        <img src={SocrobImg} alt="направление" />
                                        <div className="card-content">
                                            <h3>Социальная работа, педагогика и право</h3>
                                            <p>Работа с людьми: помощь, обучение, защита</p>
                                        </div>
                                    </div>
                                </Tilt>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default About;