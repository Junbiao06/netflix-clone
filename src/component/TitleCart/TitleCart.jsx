import React, { useEffect, useRef, useState } from "react";
import "./TitleCart.css";
import cards_data from "../../assets/cards/Cards_data";
import { Link } from "react-router-dom";

const TitleCart = ({ title, category }) => {
  const isMac = navigator.userAgentData?.platform === "macOS";
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMTU1MmM5MTA2N2UxZjg5ZWZmYWNjNGMwNTFjODVhMyIsIm5iZiI6MTc2NTM3MjA4My4zNjksInN1YiI6IjY5Mzk3MGIzYjMxZWEyNTY2NzNjZWVmOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.8ZFkNpjnKTGI9MWKuWjtYY9cigTOpZjwtWVr7pZUSq8",
    },
  };

  const handleWheel = (e) => {
    e.preventDefault();
    cardsRef.current.scrollLeft += e.deltaY * 3;
    // console.log(e.deltaY);
  };

  const throttle = (fn, t = 16) => {
    let timerId;
    return function (...args) {
      if (!timerId) {
        timerId = setTimeout(() => {
          fn.apply(this, args); // 透传事件参数
          timerId = null;
        }, t);
      }
    };
  };

  useEffect(() => {
    if (!isMac)
      cardsRef.current.addEventListener("wheel", throttle(handleWheel, 16));
    fetch(
      `https://api.themoviedb.org/3/movie/${
        category ? category : "now_playing"
      }?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => {
        // console.log(res);
        setApiData(res.results);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="title-cards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
          const { backdrop_path, original_title } = card;
          return (
            <Link to={`/player/${card.id}`} className="card" key={index}>
              <img
                src={`https://image.tmdb.org/t/p/w500/${backdrop_path}`}
                alt=""
              />
              <p>{original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default TitleCart;
