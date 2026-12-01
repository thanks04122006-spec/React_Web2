import React, { useCallback, useRef, useState } from "react";
import DailyFortuneCard from "../fortune/DailyFortuneCard";
import PlatformFilter from "./PlatformFilter";
import FeaturedWebtoons from "./FeaturedWebtoons";
import GenreTabs from "./GenreTabs";
import ReadingStatusSelect from "../library/ReadingStatusSelect";
import WebtoonCard from "../works/WebtoonCard";
import WebtoonDetail from "../works/WebtoonDetail";
import { readingStatuses } from "../library/library";
import { getFortuneDay, readFortune } from "../fortune/dailyFortune";
import { artPath, webtoons } from "../catalog/webtoons";

const featuredCount = 20;

function normalizeTitle(value) {
    return value.normalize("NFKC").toLocaleLowerCase("ko").replace(/\s+/g, "");
}

function ArchivePage({ genre, search, onGenreChange, isLibrary, library, onLibraryChange, fortune, onFortuneChange }) {
    const [sort, setSort] = useState("rating");
    const [platform, setPlatform] = useState("");
    const [excludeFinished, setExcludeFinished] = useState(false);
    const [libraryFilter, setLibraryFilter] = useState("");
    const [detail, setDetail] = useState(null);
    const listHeadingRef = useRef(null);
    const triggerRef = useRef(null);
    const selectedWork = detail?.work;
    const query = normalizeTitle(search);
    const isSearching = !isLibrary && Boolean(query);
    const isGenreList = !isLibrary && !isSearching && Boolean(genre);
    const isFeatured = !isLibrary && !isSearching && !genre;
    const archiveTitle = genre ? genre + " 웹툰" : "별점 높은 작품";
    const pageTitle = isLibrary ? "내 서재" : isSearching ? "검색 결과" : archiveTitle;
    const savedWorks = isLibrary ? webtoons.filter((work) => library[work.url]) : [];
    const matchingWorks = isLibrary
        ? savedWorks.filter((work) => !libraryFilter || library[work.url] === libraryFilter)
        : webtoons.filter((work) => {
            const matchesPlatform = !platform || work.platform === platform;
            const matchesTitleOrGenre = isSearching
                ? normalizeTitle(work.title).includes(query)
                : !genre || work.genre === genre;
            return matchesPlatform && matchesTitleOrGenre;
        });
    const works = isFeatured
        ? matchingWorks.sort((first, second) => second.rating - first.rating).slice(0, featuredCount)
        : matchingWorks;
    const fortuneWorks = excludeFinished ? webtoons.filter((work) => library[work.url] !== "finished") : webtoons;
    const hasTodayFortune = fortune?.day === getFortuneDay() && webtoons.some((work) => work.url === fortune.url);

    const closeDetail = useCallback(() => {
        setDetail(null);
        const trigger = triggerRef.current;
        const target = trigger?.isConnected && !trigger.disabled ? trigger : listHeadingRef.current;
        target?.focus({ preventScroll: true });
    }, []);

    const handleOpenDetail = (work, trigger, showFortune = false) => {
        triggerRef.current = trigger;
        setDetail({ work, showFortune });
    };

    const handleGenreSelect = (name) => {
        setDetail(null);
        onGenreChange(name);
    };

    const handleDraw = (trigger) => {
        const today = getFortuneDay();
        const storedFortune = readFortune() || fortune;
        const savedWork = storedFortune?.day === today && webtoons.find((work) => work.url === storedFortune.url);
        if (savedWork) {
            onFortuneChange(storedFortune);
            handleOpenDetail(savedWork, trigger, true);
            return;
        }
        if (!fortuneWorks.length) {
            return;
        }

        const candidates = fortuneWorks.length > 1
            ? fortuneWorks.filter((work) => work.url !== storedFortune?.url)
            : fortuneWorks;
        const work = candidates[Math.floor(Math.random() * candidates.length)];
        onFortuneChange({ day: today, url: work.url });
        handleOpenDetail(work, trigger, true);
    };

    if (!isFeatured && sort === "rating") {
        works.sort((first, second) => second.rating - first.rating);
    }
    if (sort === "title") {
        works.sort((first, second) => first.title.localeCompare(second.title, "ko"));
    }

    return (
        <>
            {!isLibrary && <GenreTabs genre={isSearching ? null : genre} onSelect={handleGenreSelect} />}
            {isFeatured && (
                <>
                    <section className="webtoon-banner" aria-label="광고: 하늘의 도서관"
                        style={{ "--banner-art": 'url("' + artPath + 'banner.webp")' }}>
                        <span>광고</span>
                        <h2>하늘의 도서관</h2>
                        <p>하늘 위 도서관에서 새로운 이야기를 만나보세요.</p>
                    </section>
                    <FeaturedWebtoons onSelect={handleOpenDetail} />
                </>
            )}
            {isFeatured && (
                <DailyFortuneCard excludeFinished={excludeFinished} onExcludeFinishedChange={setExcludeFinished}
                    hasTodayFortune={hasTodayFortune} canDraw={hasTodayFortune || fortuneWorks.length > 0} onDraw={handleDraw} />
            )}
            <div className="webtoon-section-heading webtoon-archive-wide">
                <div>
                    <h1 ref={listHeadingRef} tabIndex={-1}>{pageTitle}</h1>
                    {isSearching && <span className="webtoon-search-count" role="status">{works.length}편</span>}
                </div>
                {isLibrary && savedWorks.length > 0 && (
                    <ReadingStatusSelect status={libraryFilter} onChange={setLibraryFilter} includeAll />
                )}
                {!isLibrary && (
                    <div className="webtoon-archive-controls">
                        <PlatformFilter platform={platform} onChange={setPlatform} />
                        {works.length > 0 && (
                            <div className="webtoon-sort" role="group" aria-label="작품 정렬">
                                <label><input type="checkbox" checked={sort === "rating"}
                                    onChange={(event) => setSort(event.target.checked ? "rating" : "")} /> 별점순</label>
                                <label><input type="checkbox" checked={sort === "title"}
                                    onChange={(event) => setSort(event.target.checked ? "title" : "")} /> 제목순</label>
                            </div>
                        )}
                    </div>
                )}
            </div>
            {works.length > 0 && (
                <div className={isGenreList ? "webtoon-work-grid webtoon-genre-works" : "webtoon-work-grid"}>
                    {works.map((work) => (
                        <WebtoonCard key={work.url} work={work} onSelect={handleOpenDetail} selected={work === selectedWork}
                            statusLabel={isLibrary ? readingStatuses.find(({ id }) => id === library[work.url])?.label : ""} />
                    ))}
                </div>
            )}
            {!isLibrary && works.length === 0 && (
                <p className="webtoon-panel webtoon-library-empty">일치하는 작품이 없어요.</p>
            )}
            {isLibrary && works.length === 0 && (
                <section className="webtoon-panel webtoon-library-empty" aria-label="서재 안내">
                    <p>{savedWorks.length ? "이 상태의 작품은 아직 없어요." : "아직 찜한 작품이 없어요."}</p>
                    {!savedWorks.length && <button onClick={() => onGenreChange("")}>웹툰 아카이브 둘러보기</button>}
                </section>
            )}
            {selectedWork && (
                <WebtoonDetail work={selectedWork} status={library[selectedWork.url]} onClose={closeDetail}
                    showFortune={detail.showFortune}
                    onStatusChange={(status) => onLibraryChange(selectedWork.url, status)} />
            )}
        </>
    );
}

export default ArchivePage;
