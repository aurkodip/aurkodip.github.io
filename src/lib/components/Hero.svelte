<script lang="ts">
	import { i18n } from '#lib/state/i18n.svelte';
</script>

<section id="home" class="hero-section">
	<div class="hero-container">
		<div class="hero-content">
			<div class="hero-status-pill">
				<span class="status-pulse-dot"></span>
				<span>{i18n.t('hero_badge')}</span>
			</div>

			<div class="hero-profile-header">
				<div class="hero-avatar-frame">
					<img
						src="/assets/aurkodip.jpg"
						alt="Arkadip Dey (Aurkodip Dé) - Solutions Architect"
						width="144"
						height="144"
						loading="eager"
					/>
				</div>
				<div class="hero-name-col">
					<h1 class="hero-name">Arkadip Dey <span class="hero-aka">(Aurkodip Dé)</span></h1>
					<p class="hero-role-title">Solutions Architect</p>
				</div>
			</div>

			<h2 class="hero-headline">
				{@html i18n.t('hero_headline')}
			</h2>

			<p class="hero-desc">
				{@html i18n.t('hero_desc')}
			</p>

			<div class="hero-ctas">
				<a href="#contact" class="btn-primary">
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
					<span>{i18n.t('hero_cta_contact')}</span>
				</a>
				<a href="#work" class="btn-secondary">
					<span>{i18n.t('hero_cta_work')}</span>
					<svg
						width="15"
						height="15"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2.5"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="icon-svg"
					>
						<polyline points="7 13 12 18 17 13"></polyline>
						<line x1="12" y1="6" x2="12" y2="18"></line>
					</svg>
				</a>
			</div>

			<!-- Minimal Highlights Bar -->
			<div class="hero-highlights">
				<div class="hl-item">
					<span class="hl-val">12+ Years</span>
					<span class="hl-lbl">Experience</span>
				</div>
				<div class="hl-sep">/</div>
				<div class="hl-item">
					<span class="hl-val">Android &amp; Flutter</span>
					<span class="hl-lbl">Mobile Core</span>
				</div>
				<div class="hl-sep">/</div>
				<div class="hl-item">
					<span class="hl-val">Spring &amp; Python</span>
					<span class="hl-lbl">APIs &amp; Cloud</span>
				</div>
				<div class="hl-sep">/</div>
				<div class="hl-item">
					<span class="hl-val">ISI Kolkata</span>
					<span class="hl-lbl">Postgrad</span>
				</div>
			</div>
		</div>
	</div>
</section>
