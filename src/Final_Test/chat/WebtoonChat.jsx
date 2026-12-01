import React, { useEffect, useRef, useState } from "react";
import WebtoonCard from "../works/WebtoonCard";
import { artPath, webtoons } from "../catalog/webtoons";
import "./WebtoonChat.css";

const assistantImage = artPath + "genres/mascot-fantasy.png";
const suggestedQuestions = [
    "가볍게 읽을 일상 웹툰 추천해 줘",
    "몰입감 있는 스릴러를 찾아줘",
    "판타지 입문작을 추천해 줘"
];

function ChatMessage({ children, user = false }) {
    return (
        <div className={user ? "webtoon-message-row is-user" : "webtoon-message-row"}>
            {!user && <img className="webtoon-chat-avatar" src={assistantImage} alt="" />}
            <div className="webtoon-message">{children}</div>
        </div>
    );
}

function WebtoonChat({ onShowGenre }) {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);
    const [isSending, setIsSending] = useState(false);
    const [error, setError] = useState("");
    const logRef = useRef(null);

    useEffect(() => {
        logRef.current.scrollTop = logRef.current.scrollHeight;
    }, [messages, isSending]);

    const sendMessage = async (message) => {
        const text = message.trim();
        if (!text || isSending) {
            return;
        }

        const nextMessages = [...messages, { text, user: true }];
        setMessages(nextMessages);
        setInput("");
        setError("");
        setIsSending(true);

        try {
            const response = await fetch("/api/webtoon-chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: nextMessages.slice(-11).map((message) => ({
                        role: message.user ? "user" : "assistant",
                        content: message.text
                    }))
                })
            });
            const answer = await response.json();
            if (!response.ok) {
                setError(answer.error || "AI 서버에 연결할 수 없습니다.");
            } else {
                const work = webtoons.find((item) => item.title === answer.title);
                setMessages([...nextMessages, { text: answer.reply, user: false, work }]);
                return;
            }
        } catch {
            setError("AI 서버에 연결할 수 없습니다.");
        } finally {
            setIsSending(false);
        }
        setMessages(messages);
        setInput(text);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        sendMessage(input);
    };

    return (
        <section className="webtoon-chat">
            <div className="webtoon-chat-window">
                <header className="webtoon-chat-header">
                    <img className="webtoon-chat-avatar" src={assistantImage} alt="" />
                    <div>
                        <h1>AI 챗봇</h1>
                        <p>아카이브 속 작품을 찾아주는 웹툰 추천 도우미</p>
                    </div>
                </header>
                <div ref={logRef} className="webtoon-chat-log" role="log" aria-label="웹툰 추천 대화">
                    <ChatMessage>
                        <p>오늘 어떤 웹툰을 읽고 싶나요? 좋아하는 장르나 지금 끌리는 분위기를 알려주세요.</p>
                    </ChatMessage>
                    {messages.map((message, index) => (
                        <ChatMessage key={index} user={message.user}>
                            <p>{message.text}</p>
                            {message.work && (
                                <div className="webtoon-chat-recommendation">
                                    <WebtoonCard work={message.work} />
                                    <button onClick={() => onShowGenre(message.work.genre)}>장르 작품 더 보기</button>
                                </div>
                            )}
                        </ChatMessage>
                    ))}
                    {isSending && <ChatMessage><p>작품을 찾고 있어요…</p></ChatMessage>}
                </div>
                <div className="webtoon-chat-compose">
                    {error && <p className="webtoon-chat-error" role="alert">{error}</p>}
                    {messages.length === 0 && (
                        <div className="webtoon-chat-suggestions" role="group" aria-label="추천 질문">
                            {suggestedQuestions.map((question) => (
                                <button key={question} onClick={() => sendMessage(question)}>{question}</button>
                            ))}
                        </div>
                    )}
                    <form className="webtoon-chat-form" onSubmit={handleSubmit}>
                        <input aria-label="메시지" value={input} onChange={(event) => setInput(event.target.value)}
                            maxLength={1000} disabled={isSending} placeholder="메시지를 입력하세요" />
                        <button className="webtoon-primary" disabled={isSending || !input.trim()}>전송 <span aria-hidden="true">↗</span></button>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default WebtoonChat;
