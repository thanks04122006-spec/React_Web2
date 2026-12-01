import React, { useEffect, useRef } from "react";
import ReadingStatusSelect from "../library/ReadingStatusSelect";
import { WebtoonCover } from "./WebtoonCard";
import { genreFortunes } from "../fortune/dailyFortune";
import "./WebtoonDetail.css";

function WebtoonDetail({ work, status, onStatusChange, onClose, showFortune }) {
    const titleRef = useRef(null);

    useEffect(() => {
        titleRef.current.focus({ preventScroll: true });
    }, [work, showFortune]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return (
        <aside id="webtoon-work-detail" className="webtoon-detail webtoon-panel" aria-labelledby="webtoon-detail-title">
            <div className="webtoon-detail-header">
                <h2 id="webtoon-detail-title" ref={titleRef} tabIndex={-1}>{work.title}</h2>
                <button className="webtoon-detail-close" aria-label="작품 상세 닫기" onClick={onClose}>×</button>
            </div>
            {showFortune && (
                <div className="webtoon-detail-fortune">
                    <strong><span aria-hidden="true">✧</span> 오늘의 행운 웹툰</strong>
                    <p>{genreFortunes[work.genre]}</p>
                </div>
            )}
            <div className="webtoon-detail-cover"><WebtoonCover work={work} /></div>
            <p className="webtoon-detail-meta">
                {work.genre} · {work.platform} · 별점 {work.rating.toFixed(2)} / 10
            </p>
            <h3>작품 소개</h3>
            <p className="webtoon-detail-description">{work.description}</p>
            <div className="webtoon-detail-actions">
                <button className="webtoon-save-button" aria-pressed={Boolean(status)}
                    onClick={() => onStatusChange(status ? "" : "planned")}>
                    <span className="webtoon-heart" aria-hidden="true">♥</span>
                    {status ? "찜 해제" : "찜하기"}
                </button>
                <a className="webtoon-read-link" href={work.url} target="_blank" rel="noreferrer">작품 보러가기 ↗</a>
            </div>
            {status && (
                <ReadingStatusSelect status={status} onChange={onStatusChange} className="webtoon-detail-status" />
            )}
        </aside>
    );
}

export default WebtoonDetail;
