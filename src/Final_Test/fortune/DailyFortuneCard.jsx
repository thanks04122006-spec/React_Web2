import React from "react";

function DailyFortuneCard({ excludeFinished, onExcludeFinishedChange, hasTodayFortune, canDraw, onDraw }) {
    return (
        <section className="webtoon-fortune-card" aria-labelledby="webtoon-fortune-title">
            <div>
                <h2 id="webtoon-fortune-title"><span aria-hidden="true">✧</span> 오늘의 행운 웹툰</h2>
                {hasTodayFortune ? <p>오늘 뽑은 작품을 다시 볼 수 있어요.</p> : (
                    <>
                        <p>{canDraw ? "전체 작품 중 하루 한 편을 뽑아요." : "뽑을 수 있는 작품이 없어요."}</p>
                        <label className="webtoon-discovery-option">
                            <input type="checkbox" checked={excludeFinished}
                                onChange={(event) => onExcludeFinishedChange(event.target.checked)} />
                            다 읽은 작품 제외
                        </label>
                    </>
                )}
            </div>
            <button className="webtoon-primary webtoon-fortune-button" disabled={!canDraw}
                onClick={(event) => onDraw(event.currentTarget)}>
                {hasTodayFortune ? "오늘의 결과 보기" : "운세 뽑기"}
            </button>
        </section>
    );
}

export default DailyFortuneCard;
