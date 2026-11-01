import { gsap } from 'gsap';
import SplitType from 'split-type';

export const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Animates an element with a fade-in effect.
 * @param element The HTML element to animate.
 * @param fromOpacity Initial opacity (default is 0).
 * @param toOpacity Final opacity (default is 1).
 * @param duration Animation duration in seconds (default is 1).
 */
export const fadeIn = (
    element: HTMLElement | null,
    fromOpacity: number = 0,
    toOpacity: number = 0.8,
    duration: number = 1,
    ease: string = 'power1.out'
): gsap.core.Tween | undefined => {
    if (!element) return;

    if (prefersReducedMotion()) {
        element.style.opacity = String(toOpacity);
        return;
    }

    try {
        return gsap.fromTo(
            element,
            { opacity: fromOpacity },
            { opacity: toOpacity, duration, ease }
        );
    } catch {
        element.style.opacity = String(toOpacity);
    }
};

/**
 * Animates a list of elements with a staggered fade-in effect.
 * @param elements The list of elements to animate.
 * @param fromOpacity Initial opacity (default is 0).
 * @param toOpacity Final opacity (default is 1).
 * @param duration Duration of each individual animation (default is 0.5).
 * @param stagger Time delay between each element's animation (default is 0.05).
 */
export const fadeInStaggered = (
    elements: NodeListOf<HTMLElement> | null,
    fromOpacity: number = 0,
    toOpacity: number = 1,
    duration: number = 0.5,
    stagger: number = 0.05,
    ease: string = 'power3.out'
) => {
    if (!elements) return;
    if (prefersReducedMotion()) {
        gsap.set(elements, { opacity: toOpacity });
        return;
    }
    gsap.fromTo(
        elements,
        { opacity: fromOpacity },
        { opacity: toOpacity, duration, stagger, ease }
    );
};

/**
 * Animates navigation links with a hover effect.
 *
 * - On hover, the first text (.text1) moves up with a staggered effect.
 * - Simultaneously, the second text (.text2) moves up without stagger.
 * - On mouse leave, the animation reverses.
 *
 * @param linksRef A reference to an array of HTML elements (either <li> or <a>) to animate.
 */
export const animateLinks = (
    linksRef: React.RefObject<(HTMLLIElement | HTMLAnchorElement)[]>
) => {
    if (prefersReducedMotion()) return () => undefined;

    const cleanups: Array<() => void> = [];

    linksRef.current?.forEach((link) => {
        if (!link) return;

        const firstText = link.querySelector<HTMLElement>('.text1');
        const secondText = link.querySelector<HTMLElement>('.text2');
        if (!firstText || !secondText) return;

        const text1 = new SplitType(firstText);
        const text2 = new SplitType(secondText);
        const timeline = gsap
            .timeline({ paused: true })
            .to(text1.chars, {
                yPercent: -110,
                stagger: 0.015,
                duration: 0.35,
                ease: 'power2.out',
            })
            .to(text2.chars, { yPercent: -100 }, 0);

        const playAnimation = () => timeline.play();
        const reverseAnimation = () => timeline.reverse();
        const handleFocusOut: EventListener = (event) => {
            const focusEvent = event as FocusEvent;
            if (
                focusEvent.relatedTarget instanceof Node &&
                link.contains(focusEvent.relatedTarget)
            ) {
                return;
            }
            reverseAnimation();
        };

        link.addEventListener('mouseenter', playAnimation);
        link.addEventListener('mouseleave', reverseAnimation);
        link.addEventListener('focusin', playAnimation);
        link.addEventListener('focusout', handleFocusOut);

        cleanups.push(() => {
            link.removeEventListener('mouseenter', playAnimation);
            link.removeEventListener('mouseleave', reverseAnimation);
            link.removeEventListener('focusin', playAnimation);
            link.removeEventListener('focusout', handleFocusOut);
            timeline.kill();
            text1.revert();
            text2.revert();
        });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
};
