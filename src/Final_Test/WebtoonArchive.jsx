import React, { useEffect, useState } from "react";
import ArchivePage from "./archive/ArchivePage";
import TasteQuiz from "./quiz/TasteQuiz";
import WebtoonChat from "./chat/WebtoonChat";
import WebtoonHeader from "./navigation/WebtoonHeader";
import { readFortune, saveFortune } from "./fortune/dailyFortune";
import { libraryStorageKey, readLibrary } from "./library/library";
import "./WebtoonArchive.css";

const themeStorageKey = "webtoon-theme";

function readTheme() {
    try {
        return window.localStorage.getItem(themeStorageKey) === "dark" ? "dark" : "light";
    } catch {
        return "light";
    }
}

function WebtoonArchive() {
    const [page, setPage] = useState("archive");
    const [genre, setGenre] = useState("");
    const [search, setSearch] = useState("");
    const [library, setLibrary] = useState(readLibrary);
    const [theme, setTheme] = useState(readTheme);
    const [fortune, setFortune] = useState(readFortune);

    useEffect(() => {
        try {
            window.localStorage.setItem(themeStorageKey, theme);
        } catch {
            // The selected theme still applies for the current session.
        }
    }, [theme]);

    useEffect(() => {
        try {
            window.localStorage.setItem(libraryStorageKey, JSON.stringify(library));
        } catch {
            // Keep the library available for the current session when storage is unavailable.
        }
    }, [library]);

    const updateLibrary = (url, status) => {
        setLibrary((current) => {
            const next = { ...current };
            if (status) {
                next[url] = status;
            } else {
                delete next[url];
            }
            return next;
        });
    };

    const updateFortune = (result) => {
        setFortune(result);
        saveFortune(result);
    };

    const openPage = (nextPage, nextGenre = "") => {
        setPage(nextPage);
        setGenre(nextGenre);
        setSearch("");
        window.scrollTo(0, 0);
    };

    const changeSearch = (value) => {
        if (value.trim() && page !== "archive") {
            setPage("archive");
            setGenre("");
        }
        if (value.trim() && (!search.trim() || page !== "archive")) {
            window.scrollTo(0, 0);
        }
        setSearch(value);
    };

    const changeGenre = (name) => {
        if (page !== "archive") {
            openPage("archive", name);
            return;
        }
        setGenre(name);
        setSearch("");
    };

    return (
        <div className="webtoon-app" data-theme={theme}>
            <WebtoonHeader page={page} theme={theme} search={search} onOpenPage={openPage}
                onSearchChange={changeSearch}
                onToggleTheme={() => setTheme((current) => current === "light" ? "dark" : "light")} />
            <main className="webtoon-main">
                {(page === "archive" || page === "library") && (
                    <ArchivePage key={page} genre={genre} search={search} isLibrary={page === "library"}
                        library={library} onLibraryChange={updateLibrary}
                        fortune={fortune} onFortuneChange={updateFortune}
                        onGenreChange={changeGenre} />
                )}
                {page === "quiz" && <TasteQuiz onShowGenre={(name) => openPage("archive", name)} />}
                {page === "chat" && <WebtoonChat onShowGenre={(name) => openPage("archive", name)} />}
            </main>
        </div>
    );
}

export default WebtoonArchive;
