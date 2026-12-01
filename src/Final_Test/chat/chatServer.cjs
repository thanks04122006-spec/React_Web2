const { createServer } = require("node:http");
const webtoons = require("../catalog/webtoons.json");

const catalog = webtoons.map(({ title, genre, platform, rating }) => ({ title, genre, platform, rating }));

function sendJson(response, status, data) {
    response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(data));
}

async function handleChat(request, response) {
    if (request.method !== "POST" || request.url !== "/api/webtoon-chat") {
        return sendJson(response, 404, { error: "페이지를 찾을 수 없습니다." });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
        return sendJson(response, 503, { error: "챗봇을 사용하려면 서버에 OPENAI_API_KEY를 설정해 주세요." });
    }

    let body = "";
    try {
        request.setEncoding("utf8");
        for await (const chunk of request) {
            body += chunk;
            if (body.length > 32000) {
                return sendJson(response, 413, { error: "메시지가 너무 깁니다." });
            }
        }
        body = JSON.parse(body);
    } catch {
        return sendJson(response, 400, { error: "메시지를 읽을 수 없습니다." });
    }

    const messages = body?.messages;
    if (!Array.isArray(messages) || !messages.length || messages.length > 12 ||
        messages.at(-1)?.role !== "user" || messages.some((message) =>
            !message || !["user", "assistant"].includes(message.role) ||
            typeof message.content !== "string" || !message.content.trim() || message.content.length > 1500)) {
        return sendJson(response, 400, { error: "메시지 형식을 확인해 주세요." });
    }

    try {
        const upstream = await fetch("https://api.openai.com/v1/responses", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: "Bearer " + apiKey },
            signal: AbortSignal.timeout(25000),
            body: JSON.stringify({
                model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
                store: false,
                max_output_tokens: 400,
                instructions: "웹툰 아카이브 추천 도우미입니다. 목록의 작품만 추천하고, 목록에 없는 줄거리를 지어내지 마세요. 한국어로 간결하게 답하세요. 추천할 때 title에는 목록의 정확한 제목 하나를, 추천하지 않을 때는 빈 문자열을 넣으세요. 작품 목록: " + JSON.stringify(catalog),
                input: messages.map(({ role, content }) => ({ role, content })),
                text: {
                    format: {
                        type: "json_schema",
                        name: "webtoon_reply",
                        strict: true,
                        schema: {
                            type: "object",
                            properties: { reply: { type: "string" }, title: { type: "string" } },
                            required: ["reply", "title"],
                            additionalProperties: false
                        }
                    }
                }
            })
        });
        if (!upstream.ok) {
            return sendJson(response, 502, { error: "AI 서비스에 연결할 수 없습니다. API 키와 사용 가능 상태를 확인해 주세요." });
        }
        const result = await upstream.json();
        const output = result.output.flatMap((item) => item.content || [])
            .filter((item) => item.type === "output_text").map((item) => item.text).join("");
        const answer = JSON.parse(output);
        const work = catalog.find(({ title }) => title === answer.title);
        return sendJson(response, 200, { reply: answer.reply, title: work?.title });
    } catch {
        return sendJson(response, 502, { error: "AI 답변을 가져오지 못했습니다. 잠시 후 다시 시도해 주세요." });
    }
}

createServer(handleChat).listen(3001, "127.0.0.1", () => {
    console.log("Webtoon chat API listening on http://127.0.0.1:3001");
});
