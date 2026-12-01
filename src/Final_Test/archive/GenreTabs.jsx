import React from "react";
import { artPath, genres } from "../catalog/webtoons";

function GenreTabs({ genre, onSelect }) {
    return (
        <nav className="webtoon-genre-tabs" aria-label="장르 선택">
            <button className="webtoon-genre-button" aria-pressed={genre === ""} onClick={() => onSelect("")}>
                <span className="webtoon-genre-all" aria-hidden="true">▦</span>
                <strong>추천</strong>
            </button>
            {genres.map(({ name, icon }) => (
                <button key={name} className="webtoon-genre-button"
                    aria-pressed={genre === name} onClick={() => onSelect(name)}>
                    <img className="webtoon-genre-icon" src={artPath + "genres/" + icon} alt="" />
                    <strong>{name}</strong>
                </button>
            ))}
        </nav>
    );
}

export default GenreTabs;
