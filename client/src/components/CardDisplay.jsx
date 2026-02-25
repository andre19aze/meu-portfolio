import React, { useEffect, useRef } from 'react';

const CardDisplay = ({ activeKey, data, onClose }) => {
    const displayRef = useRef(null);

    useEffect(() => {
        if (activeKey && displayRef.current) {
            displayRef.current.scrollTop = 0;
            displayRef.current.style.opacity = 0;
            setTimeout(() => {
                if(displayRef.current) displayRef.current.style.opacity = 1;
            }, 50);
        }
    }, [activeKey]);

    if (!activeKey) {
        return (
            <div id="content-area" className="w-full max-w-6xl min-h-[500px]">
                <div id="placeholder-text" className="text-center text-gray-400 italic">
                    Clique nos pontos destacados para explorar a trajetória
                </div>
            </div>
        );
    }

    const items = data[activeKey];
    const isFlex = activeKey === "origem" || activeKey === "educacao";
    const containerClass = isFlex ? "flex justify-center pb-10 flex-wrap" : "grid grid-cols-1 lg:grid-cols-2 gap-6 pb-10";

    return (
        <div id="content-area" className="w-full max-w-6xl min-h-[500px]">
             <div
                id="card-display"
                ref={displayRef}
                className="transition-opacity duration-500 overflow-y-auto max-h-[75vh] px-4 custom-scrollbar"
             >
                <div id="cards-container" className={containerClass}>
                    <div className="col-span-full flex justify-end -mb-4 order-first w-full">
                        <button onClick={onClose} className="text-gray-300 hover:text-black transition-colors text-2xl">✕</button>
                    </div>

                    {items && items.map((item, index) => (
                        <div key={index} className="bg-white border border-gray-100 shadow-sm rounded-xl p-8 flex flex-col max-w-2xl text-left">
                            <div className="flex justify-between items-start mb-6 border-b border-gray-50 pb-4">
                                <div>
                                    <span className="text-xs text-gray-400 font-mono tracking-widest uppercase">{item.period}</span>
                                    <h2 className="text-2xl font-bold mt-1">{item.title}</h2>
                                    <p className="text-gray-500 font-medium text-sm">{item.role}</p>
                                </div>
                            </div>
                            <div
                                className="text-gray-700 leading-relaxed mb-8 text-sm text-justify"
                                dangerouslySetInnerHTML={{ __html: item.desc }}
                            ></div>
                            <div className="border-t border-gray-100 pt-6 mt-auto">
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Destaques</span>
                                <ul className="mt-4 space-y-2">
                                    {item.highlights.map((h, i) => (
                                        <li key={i} className="text-xs text-gray-600 flex items-center bg-gray-50 px-3 py-2 rounded-md">
                                            <span className="mr-2 text-black opacity-20">•</span> {h}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CardDisplay;
