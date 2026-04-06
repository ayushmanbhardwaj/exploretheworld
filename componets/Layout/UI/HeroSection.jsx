import { FaLongArrowAltRight } from 'react-icons/fa'
export const HeroSection = ()=>{
    return (
    <main className="hero-section main">
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className="heading-xl">
            EXPLORE THE WORLD,ONE COUNTRY AT A TIME.
          </h1>
          <p className="paragraph">
              Discover the history, culture, and beauty of every nation. Sort,
            search, and filter through countries to find the details you need.
          </p>
          <button className="btn btn-darken btn-inline bg-white-box">
            Start Exploring <FaLongArrowAltRight />
          </button>
        </div>
        <div className="hero-image">
          <img src="/images/wolrd.jpg" alt="beautiful image" className="banner-image" />
        </div>

      </div>
    </main>
  );
};