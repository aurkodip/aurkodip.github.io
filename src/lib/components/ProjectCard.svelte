<script lang="ts">
	import type { ProjectItem } from '#lib/data/projects';
	import { reveal } from '#lib/actions/reveal';

	interface Props {
		project: ProjectItem;
	}

	let { project }: Props = $props();

	const prefix = $derived(project.id === 'aquaplayer' ? 'aqua' : project.id);

	let activeIndex = $state(0);

	function goToIndex(idx: number) {
		if (!project.screens || project.screens.length === 0) return;
		activeIndex = (idx + project.screens.length) % project.screens.length;
	}

	function nextSlide() {
		goToIndex(activeIndex + 1);
	}

	function prevSlide() {
		goToIndex(activeIndex - 1);
	}

	// Touch swipe support
	let touchStartX = 0;
	let touchEndX = 0;

	function handleTouchStart(e: TouchEvent) {
		touchStartX = e.touches[0].clientX;
	}

	function handleTouchEnd(e: TouchEvent) {
		touchEndX = e.changedTouches[0].clientX;
		const diff = touchStartX - touchEndX;
		if (Math.abs(diff) > 40) {
			if (diff > 0) nextSlide();
			else prevSlide();
		}
	}
</script>

<article class="case-grid-card" use:reveal>
	<div class="cgc-visual">
		<div class="visual-header">
			<div class="vis-header-left">
				<span class="vis-dot {project.dotColor}"></span>
				<span class="vis-title">{project.subtitle}</span>
			</div>
			<span class="{prefix}-pill-tag">{project.pillTag}</span>
		</div>

		{#if project.screens && project.screens.length > 0}
			<!-- Screen selection tabs -->
			<div class="{prefix}-screen-tabs">
				{#each project.screens as screen, idx}
					<button
						type="button"
						class="{prefix}-tab"
						class:active={activeIndex === idx}
						onclick={() => (activeIndex = idx)}
					>
						<span class="tab-dot"></span> <span>{screen.tabLabel}</span>
					</button>
				{/each}
			</div>

			<!-- Device Stage & Phone Frame Carousel -->
			<div class="{prefix}-device-stage">
				<div class="{prefix}-phone-frame">
					<!-- Carousel Viewport & Track -->
					<div
						class="carousel-viewport"
						role="region"
						aria-roledescription="carousel"
						aria-label="{project.subtitle} screenshots"
						ontouchstart={handleTouchStart}
						ontouchend={handleTouchEnd}
					>
						<div
							class="carousel-track"
							style="transform: translateX(-{activeIndex * 100}%);"
						>
							{#each project.screens as screen, idx}
								<div class="carousel-slide" class:active={activeIndex === idx}>
									<img
										src={screen.imageSrc}
										alt={screen.altText}
										class="{prefix}-phone-screenshot"
										loading="lazy"
										decoding="async"
										width="280"
										height="570"
									/>
								</div>
							{/each}
						</div>

						<!-- Carousel Navigation Arrows -->
						{#if project.screens.length > 1}
							<button
								type="button"
								class="carousel-arrow prev"
								aria-label="Previous screenshot"
								onclick={(e) => {
									e.stopPropagation();
									prevSlide();
								}}
							>
								<svg
									width="14"
									height="14"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2.5"
									stroke-linecap="round"
									stroke-linejoin="round"
								>
									<polyline points="15 18 9 12 15 6"></polyline>
								</svg>
							</button>
							<button
								type="button"
								class="carousel-arrow next"
								aria-label="Next screenshot"
								onclick={(e) => {
									e.stopPropagation();
									nextSlide();
								}}
							>
								<svg
									width="14"
									height="14"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2.5"
									stroke-linecap="round"
									stroke-linejoin="round"
								>
									<polyline points="9 18 15 12 9 6"></polyline>
								</svg>
							</button>

							<!-- Carousel Indicator Dots -->
							<div class="carousel-dots">
								{#each project.screens as _, idx}
									<button
										type="button"
										class="carousel-dot"
										class:active={activeIndex === idx}
										aria-label="Screenshot {idx + 1}"
										onclick={() => (activeIndex = idx)}
									></button>
								{/each}
							</div>
						{/if}
					</div>
				</div>
			</div>
		{:else if project.isCustomInteractive}
			<!-- Custom Interactive Widget: VectraFit -->
			<div class="aqua-device-stage">
				<div class="aqua-phone-frame">
					<div class="dev-vitals-card-lg">
						<div class="dev-app-hdr">
							<span class="dev-app-name">VectraFit</span>
							<span class="dev-badge green">Live Sync</span>
						</div>
						<div class="dev-activity-summary">
							<div class="dvc-label">Daily Movement</div>
							<div class="dvc-num">1,840 <small>kcal</small></div>
							<div class="dev-progress-pill">
								<div class="dpp-bar" style="width: 82%;"></div>
							</div>
						</div>
						<div class="dev-metrics-mini-grid">
							<div class="dmm-cell">
								<div class="dmm-icon">
									<svg
										width="15"
										height="15"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2.5"
										stroke-linecap="round"
										stroke-linejoin="round"
									>
										<path
											d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
										></path>
									</svg>
								</div>
								<div>
									<span class="dmm-val">72</span>
									<span class="dmm-lbl">BPM</span>
								</div>
							</div>
							<div class="dmm-cell">
								<div class="dmm-icon">
									<svg
										width="15"
										height="15"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2.5"
										stroke-linecap="round"
										stroke-linejoin="round"
									>
										<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
									</svg>
								</div>
								<div>
									<span class="dmm-val">8.4</span>
									<span class="dmm-lbl">km Run</span>
								</div>
							</div>
						</div>
						<div class="dev-tx-item">
							<span>Instant Edge Inference</span>
							<span class="dtx-speed">Sub-5ms</span>
						</div>
					</div>
				</div>
			</div>
		{/if}
	</div>

	<div class="cgc-body">
		<div class="case-meta-row">
			<span class="case-platform">{project.platform}</span>
			<span class="case-divider">/</span>
			<span class="case-role">{project.role}</span>
		</div>
		<h3 class="case-title">{project.title}</h3>
		<p class="cgc-desc">
			{project.description}
		</p>

		<div class="case-metrics">
			{#each project.metrics as metric}
				<div class="c-metric">
					<span class="metric-val" class:highlight={metric.highlight}>{metric.value}</span>
					<span class="metric-lbl">{metric.label}</span>
				</div>
			{/each}
		</div>

		<div class="case-tags-row">
			{#each project.tags as tag}
				<span class="tag">{tag}</span>
			{/each}
		</div>

		<div class="case-actions">
			{#if project.storeUrl}
				<a href={project.storeUrl} target="_blank" rel="noopener" class="case-store-link">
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
						<polygon points="5 3 19 12 5 21 5 3"></polygon>
					</svg>
					<span>View on Google Play</span>
				</a>
			{:else if project.contactAnchor}
				<a href="#contact" class="case-link">
					<span>Discuss Similar Project</span>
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
						<line x1="5" y1="12" x2="19" y2="12"></line>
						<polyline points="12 5 19 12 12 19"></polyline>
					</svg>
				</a>
			{/if}
		</div>
	</div>
</article>
