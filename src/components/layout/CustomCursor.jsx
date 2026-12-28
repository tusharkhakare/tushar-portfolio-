import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const dotRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const dot = dotRef.current;
        if (!cursor || !dot) return;

        // Follower (Ring)
        const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power2" });
        const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power2" });

        // Dot
        const dotXTo = gsap.quickTo(dot, "x", { duration: 0.05, ease: "power2" });
        const dotYTo = gsap.quickTo(dot, "y", { duration: 0.05, ease: "power2" });

        const mouseMove = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
            dotXTo(e.clientX);
            dotYTo(e.clientY);
        };

        // Add hover scale effect for all interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, [class*="cursor-pointer"]');
        const cursorTextElement = document.createElement('div');
        cursorTextElement.className = 'absolute top-1/2 left-1/2 transform -translate-x-[50%] -translate-y-[50%] text-white font-bold text-[6px] tracking-widest uppercase opacity-0 transition-opacity duration-300 pointer-events-none text-center w-full mt-[1px]';
        cursor.appendChild(cursorTextElement);

        const mouseEnterInteractive = (e) => {
            const target = e.currentTarget;
            const customText = target.getAttribute('data-cursor-text');
            const customColor = target.getAttribute('data-cursor-color');

            if (customText) {
                // Expanding for specific social/nav links to reveal text
                cursorTextElement.innerText = customText;

                // If the dynamic cursor color is white (GitHub), make the inside text black so it is readable
                if (customColor === '#ffffff') {
                    cursorTextElement.classList.remove('text-white');
                    cursorTextElement.classList.add('text-black');
                } else {
                    cursorTextElement.classList.remove('text-black');
                    cursorTextElement.classList.add('text-white');
                }

                gsap.to(cursor, {
                    scale: 3,
                    borderColor: customColor || '#ffa116',
                    backgroundColor: customColor || '#ffa116',
                    duration: 0.3
                });
                gsap.to(dot, { opacity: 0, duration: 0.2 });
                gsap.to(cursorTextElement, { opacity: 1, duration: 0.3 });
                cursor.classList.remove('mix-blend-difference');
            } else {
                // Default interactive hover for other elements now matches LeetCode Orange
                gsap.to(cursor, {
                    scale: 1.5,
                    bg: 'rgba(255, 161, 22, 0.1)', // Light orange transparent 
                    borderColor: '#ffa116',
                    duration: 0.3
                });
                cursor.classList.remove('mix-blend-difference');
            }
        };

        const mouseLeaveInteractive = () => {
            cursorTextElement.innerText = '';
            gsap.to(cursorTextElement, { opacity: 0, duration: 0.2 });
            gsap.to(cursor, {
                scale: 1,
                backgroundColor: 'transparent',
                borderColor: '#ffa116', // Reset to LeetCode Orange
                duration: 0.3
            });
            gsap.to(dot, { opacity: 1, duration: 0.2 });
            cursor.classList.add('mix-blend-difference');
        };

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', mouseEnterInteractive);
            el.addEventListener('mouseleave', mouseLeaveInteractive);
        });

        window.addEventListener("mousemove", mouseMove);

        return () => {
            window.removeEventListener("mousemove", mouseMove);
            interactiveElements.forEach(el => {
                el.removeEventListener('mouseenter', mouseEnterInteractive);
                el.removeEventListener('mouseleave', mouseLeaveInteractive);
            });
            if (cursor.contains(cursorTextElement)) {
                cursor.removeChild(cursorTextElement);
            }
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                // Changed default border to #ffa116 (LeetCode orange)
                className="fixed top-0 left-0 w-8 h-8 border border-[#ffa116] rounded-full pointer-events-none z-40 transform -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden md:flex items-center justify-center text-center"
            />
            <div
                ref={dotRef}
                // Changed default dot to #ffa116
                className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#ffa116] rounded-full pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden md:block"
            />
        </>
    );
};

export default CustomCursor;
