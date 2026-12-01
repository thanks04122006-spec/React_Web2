import React from "react";
import { readingStatuses } from "./library";

function ReadingStatusSelect({ status, onChange, includeAll = false, className }) {
    return (
        <label className={className ? "webtoon-library-status " + className : "webtoon-library-status"}>
            읽기 상태
            <select value={status} onChange={(event) => onChange(event.target.value)}>
                {includeAll && <option value="">전체</option>}
                {readingStatuses.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
            </select>
        </label>
    );
}

export default ReadingStatusSelect;
