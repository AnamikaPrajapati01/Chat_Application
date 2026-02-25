import React from 'react';


const SenderMessage = ({ message, image }) => {
    return (
        <div className="flex justify-end mb-4 group animate-in fade-in slide-in-from-right-8 duration-500 ease-out fill-mode-both">
            <div className="max-w-[75%] md:max-w-[65%] flex flex-col items-end gap-1.5">
                <div className="px-5 py-3 rounded-2xl rounded-tr-none bg-indigo-600 text-white shadow-xl shadow-indigo-500/10 transition-all hover:scale-[1.02] active:scale-95 cursor-default">
                    {image && (
                        <div className="max-w-[240px] overflow-hidden mb-2 rounded-lg">
                            <img src={image} alt="Sent" className="w-full h-auto max-h-[200px] object-contain rounded-lg shadow-inner" />
                        </div>
                    )}
                    {message && (
                        <p className="text-[15px] leading-relaxed font-medium">
                            {message}
                        </p>
                    )}

                </div>

            </div>

        </div>

    );
};

export default SenderMessage;
