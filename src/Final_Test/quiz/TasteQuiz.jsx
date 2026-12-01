import React, { useState } from "react";
import { artPath, genres } from "../catalog/webtoons";
import "./TasteQuiz.css";

const questions = [
    { title: "오해를 풀 기회가 왔는데 주인공이 끝내 아무 말도 하지 않아요. 읽을 때 어떤 느낌이 가장 가까운가요?", options: [
        ["일상", "답답함", "한마디면 풀릴 오해가 길어지니 답답해요."],
        ["드라마", "안타까움", "할 말을 속으로 삼키는 주인공이 안타까워요."],
        ["로맨스", "공감", "마음이 복잡하면 오히려 말이 나오지 않는다는 게 이해돼요."],
        ["스릴러", "호기심", "말하지 못하는 이유가 따로 있을 것 같아 더 읽고 싶어요."]
    ] },
    { title: "악역이 주인공의 공을 가로채고 사람들의 박수까지 받아요. 어떤 느낌이 드나요?", options: [
        ["액션", "분노", "남의 노력을 빼앗고도 당당한 모습에 화가 나요."],
        ["드라마", "억울함", "주인공 입장이 된 것처럼 제가 다 억울해요."],
        ["스릴러", "긴장감", "주인공이 바로 반박할지, 상황이 더 나빠질지 조마조마해요."],
        ["일상", "피로감", "억울한 일이 또 반복되는 걸 보니 잠깐 책을 덮고 싶어요."]
    ] },
    { title: "주인공이 낡은 지도를 발견하고, 거기에 표시된 길을 따라가요. 이 대목을 읽을 때 어떤가요?", options: [
        ["판타지", "몰입", "주변 풍경을 머릿속에 그리다 보니 시간 가는 줄 몰라요."],
        ["스릴러", "불안", "길이 갈수록 인적이 드물어져 무슨 일이 생길까 불안해요."],
        ["액션", "기대감", "목적지에서 어떤 난관과 마주할지 기대돼요."],
        ["일상", "지루함", "길과 지형 설명이 길어지면 다음 장면까지 넘기고 싶어요."]
    ] },
    { title: "오래 헤어진 두 사람이 다시 만나 말없이 나란히 걸어요. 어떻게 느끼나요?", options: [
        ["로맨스", "설렘", "아무 말도 없는데 두 사람의 마음이 전해지는 것 같아 설레요."],
        ["일상", "편안함", "별일 없이 걷는 조용한 장면을 읽으니 마음이 편해요."],
        ["드라마", "뭉클함", "함께 걷기까지 두 사람이 견뎠을 시간을 떠올리니 뭉클해요."],
        ["로맨스", "답답함", "이제야 만났는데 중요한 얘기를 계속 미루니 답답해요."]
    ] },
    { title: "마지막 장에서 앞서 나온 단서의 의미가 밝혀지면서 사건이 뒤집혀요. 어떤 반응이 먼저 나오나요?", options: [
        ["스릴러", "놀라움", "사소해 보였던 단서가 결말을 바꿔서 놀라요."],
        ["액션", "통쾌함", "주인공이 밀리던 상황을 단번에 뒤집어서 속이 시원해요."],
        ["판타지", "호기심", "이 반전으로 이야기 세계에 또 어떤 비밀이 생길지 궁금해요."],
        ["드라마", "여운", "진실을 알게 된 인물의 마음이 책을 덮은 뒤에도 남아요."]
    ] }
];

function TasteQuiz({ onShowGenre }) {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState([]);
    const question = questions[step];

    const selectAnswer = (option) => {
        const nextAnswers = [...answers];
        nextAnswers[step] = option;
        setAnswers(nextAnswers);
    };

    const restartQuiz = () => {
        setStep(0);
        setAnswers([]);
    };

    if (!question) {
        const scores = {};
        answers.forEach(([genre]) => {
            scores[genre] = (scores[genre] || 0) + 1;
        });
        const rankedAnswers = answers.map(([genre]) => genre).reverse()
            .sort((first, second) => scores[second] - scores[first]);
        const reactions = [...new Set(answers.map(([, reaction]) => reaction))];
        const result = genres.find((genre) => genre.name === rankedAnswers[0]);

        return (
            <section className="webtoon-quiz webtoon-panel webtoon-result">
                <div className="webtoon-result-illustration">
                    <img src={artPath + "genres/" + result.icon} alt="" />
                </div>
                <div className="webtoon-result-content">
                    <h1>나의 취향은 <em>{result.name}</em></h1>
                    <p>{result.description}</p>
                    <h2>읽으면서 고른 반응</h2>
                    <ul className="webtoon-result-reactions">
                        {reactions.map((reaction) => <li key={reaction}>{reaction}</li>)}
                    </ul>
                    <div className="webtoon-actions">
                        <button onClick={restartQuiz}>다시 풀기</button>
                        <button className="webtoon-primary" onClick={() => onShowGenre(result.name)}>추천 웹툰 보기</button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="webtoon-quiz">
            <header className="webtoon-quiz-header">
                <div className="webtoon-quiz-heading">
                    <img src={artPath + "genres/mascot-slice-of-life.png"} alt="" />
                    <div>
                        <h1>취향 퀴즈</h1>
                        <p>장면을 읽고 내 반응과 가장 가까운 답을 골라 보세요.</p>
                    </div>
                </div>
                <div className="webtoon-progress">
                    <span>{step + 1} / {questions.length}</span>
                    <progress value={step + 1} max={questions.length} aria-label="퀴즈 진행 상황" />
                </div>
            </header>
            <div className="webtoon-panel webtoon-quiz-question">
                <h2 aria-live="polite">{question.title}</h2>
                <div className="webtoon-options" role="group" aria-label="답변 선택">
                    {question.options.map((option) => (
                        <label key={option[1]} className={answers[step] === option ? "is-selected" : ""}>
                            <input type="checkbox" checked={answers[step] === option}
                                onChange={(event) => selectAnswer(event.target.checked ? option : null)} />
                            <span className="webtoon-option-text">
                                <strong>{option[1]}</strong>
                                <span>{option[2]}</span>
                            </span>
                        </label>
                    ))}
                </div>
                <div className="webtoon-actions">
                    <button disabled={step === 0} onClick={() => setStep(step - 1)}>이전</button>
                    <button className="webtoon-primary" disabled={!answers[step]} onClick={() => setStep(step + 1)}>
                        {step === questions.length - 1 ? "결과 보기" : "다음"}
                    </button>
                </div>
            </div>
        </section>
    );
}

export default TasteQuiz;
