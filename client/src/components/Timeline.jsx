import React from 'react';

const Timeline = ({ data, activeKey, onDotClick }) => {
    const keys = ["origem", "educacao"];
    for (let year = 2007; year <= 2026; year++) {
        keys.push(year.toString());
    }

    return (
        <div className="relative w-full max-w-[95%] mb-20 px-10">
            <div className="absolute inset-0 timeline-line mx-10"></div>
            <div className="relative flex justify-between items-center">
                <div id="timeline-dots" className="flex justify-between w-full min-h-[60px]">
                    {keys.map((key) => {
                         const hasData = !!data[key];
                         const isActive = activeKey === key;
                         const labelText = key === "origem" ? "A Origem" : key === "educacao" ? "Educação" : key;

                         return (
                            <div
                                key={key}
                                className="flex flex-col items-center group cursor-pointer px-1"
                                onClick={() => hasData && onDotClick(key)}
                            >
                                <div className={`dot w-3 h-3 rounded-full mb-4 ${hasData ? 'bg-gray-800' : 'bg-gray-200'} ${isActive ? 'active' : ''}`}></div>
                                <span className={`text-[9px] ${hasData ? 'font-bold text-black' : 'text-gray-300'}`}>
                                    {labelText}
                                </span>
                            </div>
                         );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Timeline;
