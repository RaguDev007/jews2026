import { useEffect } from 'react';

export default function useReveal() {
    useEffect(() => {
        // Set up the observer
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        // A function to find and observe new elements
        const observeElements = () => {
            const els = document.querySelectorAll('.reveal:not(.is-visible)');
            els.forEach((el) => observer.observe(el));
        };

        // Run immediately
        observeElements();

        // Optional: Set up a tiny mutation observer to catch elements added later by React
        const mutationObserver = new MutationObserver(observeElements);
        mutationObserver.observe(document.body, { childList: true, subtree: true });

        return () => {
            observer.disconnect();
            mutationObserver.disconnect();
        };
    }, []);
}