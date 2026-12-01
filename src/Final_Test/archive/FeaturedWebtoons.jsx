import React, { useState } from "react";
import { WebtoonCover } from "../works/WebtoonCard";
import { webtoons } from "../catalog/webtoons";
import "./FeaturedWebtoons.css";

const carouselTitles = [
    "악녀는 마리오네트", "별을 품은 소드마스터", "스위트홈",
    "무한의 마법사", "어느 날 공주가 되어버렸다", "일렉시드"
];

const recommendationTitles = [
    "재혼 황후", "나 혼자만 레벨업", "마루는 강쥐", "정년이", "똑 닮은 딸", "화산귀환"
];

const carouselWorks = carouselTitles.map((title) => webtoons.find((work) => work.title === title)).filter(Boolean);
const recommendations = recommendationTitles.map((title) => webtoons.find((work) => work.title === title)).filter(Boolean);

function FeaturedWebtoons({ onSelect }) {
    const [index, setIndex] = useState(0);
    const count = carouselWorks.length;
    const firstPreview = (index + count - 1) % count;
    const lastPreview = (index + 1) % count;
    const visibleWorks = [carouselWorks[firstPreview], carouselWorks[index], carouselWorks[lastPreview]];

    const move = (direction) => {
        setIndex((current) => (current + direction + count) % count);
    };

    return (
        <div className="webtoon-featured">
            <section className="webtoon-carousel" aria-label="주목할 작품">
                {visibleWorks.map((work, position) => (
                    <button key={position} className="webtoon-featured-tile"
                        onClick={(event) => onSelect(work, event.currentTarget)}>
                        <WebtoonCover work={work} eager />
                        <span className="webtoon-featured-caption">
                            <span>{work.platform} · {work.genre}</span>
                            <strong>{work.title}</strong>
                        </span>
                    </button>
                ))}
                <button className="webtoon-carousel-arrow is-previous" aria-label="이전 추천 작품" onClick={() => move(-1)}>‹</button>
                <span className="webtoon-carousel-counter" role="status" aria-label="추천 위치">{index + 1} / {count}</span>
                <button className="webtoon-carousel-arrow is-next" aria-label="다음 추천 작품" onClick={() => move(1)}>›</button>
            </section>
            <section className="webtoon-editor-picks" aria-labelledby="webtoon-editor-picks-title">
                <h2 id="webtoon-editor-picks-title">아카이브 추천</h2>
                <div>
                    {recommendations.map((work) => (
                        <button key={work.url} className="webtoon-featured-tile"
                            onClick={(event) => onSelect(work, event.currentTarget)}>
                            <WebtoonCover work={work} />
                            <span className="webtoon-featured-caption">
                                <span>{work.genre}</span>
                                <strong>{work.title}</strong>
                            </span>
                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default FeaturedWebtoons;
