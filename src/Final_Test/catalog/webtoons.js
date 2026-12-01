export const genres = [
    { name: "로맨스", icon: "mascot-romance.png", description: "마음을 움직이는 만남과 관계에 끌려요." },
    { name: "액션", icon: "mascot-action.png", description: "속도감 있는 대결과 성장에 끌려요." },
    { name: "판타지", icon: "mascot-fantasy.png", description: "마법과 새로운 세계를 탐험하는 이야기를 좋아해요." },
    { name: "스릴러", icon: "mascot-thriller.png", description: "반전과 단서를 따라가는 이야기를 좋아해요." },
    { name: "일상", icon: "mascot-slice-of-life.png", description: "작은 순간에서 발견하는 위로를 좋아해요." },
    { name: "드라마", icon: "mascot-drama.png", description: "인물의 선택과 감정이 오래 남는 이야기를 좋아해요." }
];

export { default as webtoons } from "./webtoons.json";

export const artPath = process.env.PUBLIC_URL + "/webtoon-art/";
