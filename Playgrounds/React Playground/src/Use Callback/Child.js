import React, { memo, useRef } from "react";

const Child = ({ count2 }) => {
    const renderCount = useRef(0);

    renderCount.current += 1;

    return (
        <div>
            <span className="badge bg-light text-dark">
                count 2:
            </span>
            {count2}
            <div>
                Child rendered:
                {renderCount.current}
            </div>
        </div>
    );
};

export default memo(Child);