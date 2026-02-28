import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { fetchSimpleIcons, renderSimpleIcon } from 'react-icon-cloud';

const slugs = [
    "typescript",
    "javascript",
    "react",
    "angular",
    "html5",
    "css3",
    "nodedotjs",
    "vercel",
    "jest",
    "jasmine",
    "git",
    "jira",
    "github",
    "nextdotjs",
    "figma",
];

function renderIcon(icon) {
    return renderSimpleIcon({
        icon,
        bgHex: "#080510",
        fallbackHex: "#ffffff",
        minContrastRatio: 2,
        size: 38,
        aProps: {
            href: undefined,
            target: undefined,
            rel: undefined,
            onClick: (e) => e.preventDefault(),
        },
    });
}

export default function LogoMarquee() {
    const [icons, setIcons] = useState(null);
    const repetitions = 3;
    const radius = 800;

    useEffect(() => {
        fetchSimpleIcons({ slugs }).then(setData => setIcons(setData));
    }, []);

    const iconItems = useMemo(() => {
        if (!icons) return [];
        const iconList = Object.values(icons.simpleIcons);
        // Repeat to fill the circle
        return Array(repetitions).fill(iconList).flat();
    }, [icons]);

    return (
        <div className="absolute inset-x-0 bottom-0 h-[400px] w-full lg:hidden overflow-hidden z-10">
            {/* Decorative Gradient Background (Static) */}
            <div className="absolute inset-0 before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_bottom_center,#8350e8,transparent_70%)] before:opacity-40" />

            {/* Container for the rotating wheel */}
            <div className="absolute left-1/2 bottom-[-1550px] w-[1600px] h-[1600px] -translate-x-1/2 rounded-full border-t border-white/5 bg-[#030014]">
                <motion.div
                    className="w-full h-full relative"
                    animate={{ rotate: 360 }}
                    transition={{ ease: "linear", duration: 120, repeat: Infinity }}
                >
                    {iconItems.map((icon, index) => {
                        const totalItems = iconItems.length;
                        const angleStep = 360 / totalItems;
                        const angle = index * angleStep;

                        return (
                            <div
                                key={index}
                                className="absolute left-1/2 top-1/2 w-0 h-0 flex items-center justify-center"
                                style={{
                                    transform: `rotate(${angle}deg) translateY(-${radius}px)`
                                }}
                            >
                                <div className="transform -translate-y-[55px] flex flex-col items-center gap-1.5">
                                    <div className="w-[38px] h-[38px]">
                                        {renderIcon(icon)}
                                    </div>
                                    <span className="text-[11px] text-gray-200 whitespace-nowrap font-medium px-2 py-0.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/5">
                                        {icon.title}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>

            {/* Text "Trusted by experts" - Static */}
            <div className="absolute inset-x-0 top-16 text-center z-20 pointer-events-none">
                <div className="text-[24px] text-gray-400 font-light">
                    <span className="text-indigo-400">Aprovado por especialistas.</span>
                    <br />
                    <span>Usado pelos líderes.</span>
                </div>
            </div>

            {/* Sparkles layer */}
            <div className="absolute inset-0 pointer-events-none" />
        </div>
    );
}
