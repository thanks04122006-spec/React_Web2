import React, { useRef } from "react";

const menus = [
    { id: "archive", icon: "▤", label: "아카이브" },
    { id: "library", icon: "♥", label: "내 서재" },
    { id: "quiz", icon: "☑", label: "취향 퀴즈" },
    { id: "chat", icon: "☏", label: "AI 챗봇" }
];
function WebtoonHeader({ page, theme, search, onOpenPage, onSearchChange, onToggleTheme }) {
    const searchRef = useRef(null);

    const clearSearch = () => {
        onSearchChange("");
        searchRef.current.focus();
    };

    return (
        <header className="webtoon-header">
            <button className="webtoon-brand" onClick={() => onOpenPage("archive")}>
                <span aria-hidden="true">✦</span> 웹툰 아카이브
            </button>
            <nav aria-label="주 메뉴">
                {menus.map(({ id, icon, label }) => (
                    <button key={id} aria-current={page === id ? "page" : undefined} onClick={() => onOpenPage(id)}>
                        <span className={id === "library" ? "webtoon-heart" : undefined} aria-hidden="true">{icon}</span>
                        {label}
                    </button>
                ))}
            </nav>
            <div className="webtoon-search" role="search" aria-label="전체 웹툰 검색">
                <input ref={searchRef} type="search" aria-label="작품 제목 검색" value={search}
                    placeholder="작품 제목을 검색하세요" onChange={(event) => onSearchChange(event.target.value)} />
                {search && <button onClick={clearSearch}>지우기</button>}
            </div>
            <button className="webtoon-theme-toggle" aria-pressed={theme === "dark"} onClick={onToggleTheme}>
                <span aria-hidden="true">{theme === "dark" ? "☾" : "☀"}</span> 다크 테마
            </button>
        </header>
    );
}

export default WebtoonHeader;
