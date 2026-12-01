import React from "react";
import { webtoons } from "../catalog/webtoons";

const platforms = [...new Set(webtoons.map(({ platform }) => platform))].sort((first, second) =>
    first.localeCompare(second, "ko"));

function PlatformFilter({ platform, onChange }) {
    return (
        <label className="webtoon-library-status">
            플랫폼
            <select value={platform} onChange={(event) => onChange(event.target.value)}>
                <option value="">전체</option>
                {platforms.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
        </label>
    );
}

export default PlatformFilter;
