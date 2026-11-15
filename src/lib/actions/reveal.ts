import type { Action } from 'svelte/action';

let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver | null {
	if (typeof window === 'undefined') return null;
	if (!observer) {
		observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const delay = Number((entry.target as HTMLElement).dataset.delay || 0);
						setTimeout(() => {
							entry.target.classList.add('visible');
						}, delay);
						observer?.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
		);
	}
	return observer;
}

export const reveal: Action<HTMLElement, { delay?: number } | void> = (node, options) => {
	node.classList.add('reveal');
	if (options?.delay) {
		node.dataset.delay = String(options.delay);
	}

	const obs = getObserver();
	if (obs) {
		obs.observe(node);
	} else {
		node.classList.add('visible');
	}

	return {
		destroy() {
			obs?.unobserve(node);
		}
	};
};
