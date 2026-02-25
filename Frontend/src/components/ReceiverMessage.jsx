import React from 'react';


const ReceiverMessage = ({ message, time, profilePic, image }) => {
    return (
        <div className="flex justify-start mb-4 group animate-in fade-in slide-in-from-left-8 duration-500 ease-out fill-mode-both">
            <div className="max-w-[75%] md:max-w-[65%] flex gap-3 items-end">
                {/* Avatar */}
                {profilePic && (
                    <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 shadow-sm border border-white mb-1">
                        <img src={profilePic} alt="User" className="w-full h-full object-cover" />
                    </div>
                )}

                <div className="flex flex-col gap-1.5">
                    <div className="px-5 py-3 rounded-2xl rounded-tl-none bg-white/10 backdrop-blur-md text-white/90 border border-white/5 shadow-xl transition-all hover:scale-[1.02] active:scale-95 cursor-default">
                        {image && (
                            <div className="max-w-[240px] overflow-hidden mb-2 rounded-lg">
                                <img src={image} alt="Received" className="w-full h-auto max-h-[200px] object-contain rounded-lg shadow-inner" />
                            </div>
                        )}
                        {message && (
                            <p className="text-[15px] leading-relaxed font-medium">
                                {message}
                            </p>
                        )}
                    </div>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest px-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {time || 'Just now'}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ReceiverMessage;
