import React from "react";
import "./Home.css";
import Navbar from "../../component/Navbar/Navbar";
import TitleCart from "../../component/TitleCart/TitleCart";

import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import Footer from "../../component/Footer/Footer";

const Home = () => {
  return (
    <div className="home">
      <Navbar />

      <div className="hero">
        <img src={hero_banner} alt="" className="banner-img" />
        <div className="hero-caption">
          <img src={hero_title} alt="" className="caption-img" />
          <p>
            Display of one of the most popular series worldwide. A thrilling
            drama that keeps you on the edge of your seat.
          </p>
          <div className="hero-btns">
            <button className="btn">
              <img src={play_icon} alt="" />
              Play
            </button>
            <button className="btn dark-btn">
              <img src={info_icon} alt="" />
              More Info
            </button>
          </div>
        </div>
      </div>
      <div className="more-cards">
        <TitleCart title={"Blockbuster Movies"} category={"top_rated"} />
        <TitleCart title={"Only on Netflix"} category={"popular"} />
        <TitleCart title={"Upcoming"} category={"upcoming"} />
        <TitleCart title={"Top pics for you"} category={"now_playing"} />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
