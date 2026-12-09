import React from "react";
import { useLanguage } from "../context/LanguageContext";
import "./css/YouTubePromo.css";

type PromoVideo = {
  title: string;
  description: string;
  url: string;
  thumbnailUrl: string;
};

const promoVideos: PromoVideo[] = [
  {
    title: "AIs Play GeoGuessr, Episode 1 (with Gemini, Claude, ChatGPT, and Grok)",
    description: "Watch AIs use image detection and their knowledge of Earth's coordinates to play Geoguessr Duels in real time.",
    url: "https://www.youtube.com/watch?v=6dV-qY0bhsQ",
    thumbnailUrl: `${process.env.PUBLIC_URL}/ep1part1-gg.jpg`,
  },
  {
    title: "AIs Play Pokemon, Episode 6 Grand Final - ChatGPT vs. Claude",
    description: "Watch real LLMs choose Pokemon, build a strategy, and battle tournament-style.",
    url: "https://www.youtube.com/watch?v=kvMS6BtdI2w",
    thumbnailUrl: `${process.env.PUBLIC_URL}/ep6-final-poke.jpg`,
  },
];

const YouTubePromo: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="youtube-promo" aria-labelledby="youtube-promo-title">
      <h2 id="youtube-promo-title">{t("ui.youtubePromo.heading")}</h2>
      <div className="youtube-promo-list">
        {promoVideos.map((video) => (
          <a
            className="youtube-promo-video"
            href={video.url}
            key={video.title}
            rel="noopener noreferrer"
            target="_blank"
          >
            <div className="youtube-promo-thumbnail">
              <img src={video.thumbnailUrl} alt="" loading="lazy" />
              <span className="youtube-promo-play" aria-hidden="true" />
            </div>
            <div className="youtube-promo-copy">
              <h3>{video.title}</h3>
              <p>{video.description}</p>
              <span>{t("ui.youtubePromo.watchOnYouTube")}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default YouTubePromo;
