const fortuneStorageKey = "webtoon-daily-fortune";
const dayFormatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
});

export const genreFortunes = {
    판타지: "익숙한 길에서 한 걸음 벗어나 보세요. 새로운 즐거움을 발견할지도 몰라요.",
    로맨스: "마음에 담아 둔 다정한 말 한마디가 오늘을 따뜻하게 만들어 줄 거예요.",
    스릴러: "스쳐 지나갈 뻔한 작은 단서가 오늘의 가장 재미있는 발견이 될 수 있어요.",
    액션: "미뤄 둔 일에 작게라도 먼저 손을 대 보세요. 그 한 걸음이 기분을 바꿔 줄 거예요.",
    일상: "오늘의 행운은 평범한 순간에 있어요. 좋아하는 음료 한 잔부터 천천히 즐겨 보세요.",
    드라마: "지금 느끼는 마음에 잠깐 귀 기울여 보세요. 몰랐던 내 마음을 알아차릴지도 몰라요."
};

export function getFortuneDay() {
    return dayFormatter.format(new Date());
}

export function readFortune() {
    try {
        const saved = JSON.parse(window.localStorage.getItem(fortuneStorageKey));
        return typeof saved?.day === "string" && typeof saved?.url === "string" ? saved : null;
    } catch {
        return null;
    }
}

export function saveFortune(fortune) {
    try {
        window.localStorage.setItem(fortuneStorageKey, JSON.stringify(fortune));
    } catch {
        // The result remains available in React state for the current session.
    }
}
