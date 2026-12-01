import React, { useState } from "react";
import { artPath, genres } from "../catalog/webtoons";

export function WebtoonCover({ work, eager = false }) {
    const genre = genres.find((item) => item.name === work.genre);
    const [failedCover, setFailedCover] = useState("");

    if (failedCover === work.coverUrl) {
        return (
            <span className="webtoon-source-cover">
                <img src={artPath + "genres/" + genre.icon} alt="" />
            </span>
        );
    }

    return <img src={work.coverUrl} alt="" loading={eager ? "eager" : "lazy"} referrerPolicy="no-referrer"
        onError={() => setFailedCover(work.coverUrl)} />;
}

function WebtoonCard({ work, onSelect, selected = false, statusLabel }) {
    return (
        <article className="webtoon-work-card">
            <WebtoonCover work={work} />
            <div className="webtoon-work-info">
                <h2>{onSelect ? (
                    <button className="webtoon-work-select" aria-expanded={selected}
                        aria-controls={selected ? "webtoon-work-detail" : undefined}
                        onClick={(event) => onSelect(work, event.currentTarget)}>{work.title}</button>
                ) : (
                    <a href={work.url} target="_blank" rel="noreferrer">{work.title}</a>
                )}</h2>
                <p>{work.platform} · <span aria-hidden="true">★</span>{" "}
                    <span className="webtoon-rating-label">별점</span> {work.rating.toFixed(2)} / 10</p>
                {statusLabel && <p className="webtoon-library-badge">{statusLabel}</p>}
            </div>
        </article>
    );
}

export default WebtoonCard;
