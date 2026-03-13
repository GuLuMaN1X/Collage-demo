import leftarrow from '../../assets/leftarrow.svg';
import rightarrow from '../../assets/rightarrow.svg';
import { useState } from 'react';  // 1. импортируем хук

const Gallery = () => {
    const [fade, setFade] = useState(false);


    // 2. массив с фото (пока заглушки, потом заменишь на свои)
    const images = [
        'src/assets/students.png',
        'src/assets/мероприятия.jpg',
        'src/assets/досуг.jpg',
        'src/assets/concues.jpg',
    ];

    // 3. состояние (какое фото показываем)
    const [currentIndex, setCurrentIndex] = useState(0);

    // 4. функции для переключения
    const nextSlide = () => {
        setFade(true);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
            setFade(false);
        }, 200);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    // 5. функция для перехода по точке
    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    return (
        <section className="gallery">
            <div className="container">
                <div className="gallery__inner">
                    <h2 className="gallery-title">Галерея</h2>

                    <div className="gallery__slider">
                        <button
                            className="gallery__arrow gallery__arrow--prev"
                            onClick={prevSlide}  // ← привязали функцию
                        >
                            <img src={leftarrow} alt="arrow" />
                        </button>

                        <div className="gallery__image-container">
                            <img
                                key={currentIndex}  // ← добавляем key
                                src={images[currentIndex]}
                                alt="Галерея"
                                className='gallery__image'
                            />
                        </div>

                        <button
                            className="gallery__arrow gallery__arrow--next"
                            onClick={nextSlide}  // ← привязали функцию
                        >
                            <img src={rightarrow} alt="arrow" />
                        </button>
                    </div>

                    {/* Пагинация (точки) */}
                    <div className="gallery__pagination">
                        {images.map((_, index) => (
                            <span
                                key={index}
                                className={`gallery__dot ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => goToSlide(index)}  // ← привязали функцию
                            ></span>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Gallery;