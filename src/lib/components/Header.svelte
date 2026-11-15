<script lang="ts">
	import { i18n, supportedLanguages } from '#lib/state/i18n.svelte';
	import MobileDrawer from './MobileDrawer.svelte';

	let isLangOpen = $state(false);
	let isMobileNavOpen = $state(false);

	function toggleLang(e: MouseEvent) {
		e.stopPropagation();
		isLangOpen = !isLangOpen;
	}

	function selectLang(code: string) {
		i18n.setLang(code);
		isLangOpen = false;
	}

	function toggleMobileNav() {
		isMobileNavOpen = !isMobileNavOpen;
	}

	function closeMobileNav() {
		isMobileNavOpen = false;
	}

	function handleWindowClick() {
		if (isLangOpen) isLangOpen = false;
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			isLangOpen = false;
			isMobileNavOpen = false;
		}
	}
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleKeydown} />

<header class="site-header">
	<nav>
		<a href="#home" class="nav-logo">
			<span class="logo-name">Arkadip Dey</span><span class="logo-dot">.</span>
		</a>

		<ul class="nav-links">
			<li><a href="#work">{i18n.t('nav_work')}</a></li>
			<li><a href="#services">{i18n.t('nav_services')}</a></li>
			<li><a href="#experience">{i18n.t('nav_experience')}</a></li>
		</ul>

		<div class="nav-actions">
			<!-- Language Selector -->
			<div class="lang-selector" class:active={isLangOpen}>
				<button
					type="button"
					class="lang-btn"
					id="langBtn"
					aria-label="Select Language"
					aria-expanded={isLangOpen}
					onclick={toggleLang}
				>
					<span class="lang-globe">
						<svg
							width="15"
							height="15"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="icon-svg"
						>
							<circle cx="12" cy="12" r="10"></circle>
							<line x1="2" y1="12" x2="22" y2="12"></line>
							<path
								d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
							></path>
						</svg>
					</span>
					<span class="lang-current" id="langCurrent">{i18n.currentLang.toUpperCase()}</span>
					<span class="lang-arrow">▾</span>
				</button>
				<ul class="lang-dropdown" id="langDropdown">
					{#each supportedLanguages as lang}
						<li>
							<button
								type="button"
								class="lang-opt"
								class:active={i18n.currentLang === lang.code}
								onclick={(e) => {
									e.stopPropagation();
									selectLang(lang.code);
								}}
							>
								{lang.code.toUpperCase()}
							</button>
						</li>
					{/each}
				</ul>
			</div>

			<!-- Contact Button -->
			<a href="#contact" class="nav-cta-btn">
				<span>{i18n.t('nav_book_call')}</span>
			</a>

			<!-- Mobile Hamburger Toggle -->
			<button
				class="mobile-nav-toggle"
				class:active={isMobileNavOpen}
				id="mobileNavToggle"
				aria-label="Toggle Navigation Menu"
				aria-expanded={isMobileNavOpen}
				aria-controls="mobileNavDrawer"
				onclick={toggleMobileNav}
			>
				<span class="hamburger-line top-line"></span>
				<span class="hamburger-line mid-line"></span>
				<span class="hamburger-line bot-line"></span>
			</button>
		</div>
	</nav>

	<!-- Mobile Drawer -->
	<MobileDrawer isOpen={isMobileNavOpen} onClose={closeMobileNav} />
</header>
