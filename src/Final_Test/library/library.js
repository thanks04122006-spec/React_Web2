export const libraryStorageKey = "webtoon-library";

export const readingStatuses = [
    { id: "planned", label: "볼 예정" },
    { id: "reading", label: "읽는 중" },
    { id: "finished", label: "다 읽음" }
];

export function readLibrary() {
    try {
        const stored = JSON.parse(window.localStorage.getItem(libraryStorageKey));
        return Object.fromEntries(Object.entries(stored || {}).filter(([, status]) =>
            readingStatuses.some(({ id }) => id === status)));
    } catch {
        return {};
    }
}
