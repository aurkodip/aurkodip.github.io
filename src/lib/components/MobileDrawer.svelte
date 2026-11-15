<script lang="ts">
	import { i18n } from '#lib/state/i18n.svelte';

	interface Props {
		isOpen: boolean;
		onClose: () => void;
	}

	let { isOpen, onClose }: Props = $props();

	$effect(() => {
		if (typeof document !== 'undefined') {
			if (isOpen) {
				document.body.classList.add('nav-open');
			} else {
				document.body.classList.remove('nav-open');
			}
		}
	});
</script>

<div class="mobile-nav-drawer" class:open={isOpen} id="mobileNavDrawer" aria-hidden={!isOpen}>
	<!-- Backdrop -->
	<button
		type="button"
		class="mobile-nav-backdrop"
		id="mobileNavBackdrop"
		aria-label="Close menu"
		onclick={onClose}
	></button>

	<div class="mobile-nav-content">
		<div class="mobile-nav-profile">
			<div class="mobile-avatar">
				<img
					src="/assets/aurkodip.jpg"
					alt="Arkadip Dey (Aurkodip Dé)"
					width="44"
					height="44"
					loading="lazy"
				/>
			</div>
			<div class="mobile-profile-info">
				<div class="mobile-profile-name">
					Arkadip Dey <span class="mobile-alt-name">(Aurkodip Dé)</span>
				</div>
				<div class="mobile-profile-role">Solutions Architect</div>
			</div>
		</div>

		<ul class="mobile-nav-links">
			<li>
				<a href="#work" class="mobile-nav-link" onclick={onClose}>
					<span class="mnl-icon">
						<svg
							width="17"
							height="17"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="icon-svg"
						>
							<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
							<polyline points="2 17 12 22 22 17"></polyline>
							<polyline points="2 12 12 17 22 12"></polyline>
						</svg>
					</span>
					<span>{i18n.t('nav_work')}</span>
					<span class="mnl-arrow">›</span>
				</a>
			</li>
			<li>
				<a href="#services" class="mobile-nav-link" onclick={onClose}>
					<span class="mnl-icon">
						<svg
							width="17"
							height="17"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="icon-svg"
						>
							<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
						</svg>
					</span>
					<span>{i18n.t('nav_services')}</span>
					<span class="mnl-arrow">›</span>
				</a>
			</li>
			<li>
				<a href="#experience" class="mobile-nav-link" onclick={onClose}>
					<span class="mnl-icon">
						<svg
							width="17"
							height="17"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="icon-svg"
						>
							<circle cx="12" cy="12" r="10"></circle>
							<polyline points="12 6 12 12 16 14"></polyline>
						</svg>
					</span>
					<span>{i18n.t('nav_experience')}</span>
					<span class="mnl-arrow">›</span>
				</a>
			</li>
			<li>
				<a href="#contact" class="mobile-nav-link" onclick={onClose}>
					<span class="mnl-icon">
						<svg
							width="17"
							height="17"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="icon-svg"
						>
							<path
								d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
							></path>
							<polyline points="22,6 12,13 2,6"></polyline>
						</svg>
					</span>
					<span>{i18n.t('nav_book_call')}</span>
					<span class="mnl-arrow">›</span>
				</a>
			</li>
		</ul>

		<div class="mobile-drawer-footer">
			<a href="#contact" class="mobile-drawer-cta" onclick={onClose}>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="icon-svg"
				>
					<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
				</svg>
				<span>{i18n.t('nav_book_call')}</span>
			</a>
			<div class="mobile-drawer-socials">
				<a
					href="mailto:aurkodip@zohomail.in?subject=Mobile%20Architecture%20%26%20Consulting%20Inquiry"
					class="mds-btn"
					aria-label="Direct Email"
					title="aurkodip@zohomail.in"
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="icon-svg"
					>
						<path
							d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
						></path>
						<polyline points="22,6 12,13 2,6"></polyline>
					</svg>
				</a>
				<a
					href="https://www.linkedin.com/in/arkadip-dey"
					target="_blank"
					rel="noopener"
					class="mds-btn"
					aria-label="LinkedIn"
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="icon-svg"
					>
						<path
							d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
						></path>
						<rect x="2" y="9" width="4" height="12"></rect>
						<circle cx="4" cy="4" r="2"></circle>
					</svg>
				</a>
				<a
					href="https://github.com/aurkodip"
					target="_blank"
					rel="noopener"
					class="mds-btn"
					aria-label="GitHub"
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="icon-svg"
					>
						<path
							d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
						></path>
					</svg>
				</a>
			</div>
		</div>
	</div>
</div>
