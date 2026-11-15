<script lang="ts">
	import { i18n } from '#lib/state/i18n.svelte';
	import { projects } from '#lib/data/projects';
	import { reveal } from '#lib/actions/reveal';
	import ProjectCard from './ProjectCard.svelte';
</script>

<section id="work" class="work-section">
	<div class="section-container">
		<div class="section-header" use:reveal>
			<span class="section-kicker">FEATURED WORK</span>
			<h2 class="section-title">{i18n.t('section_work')}</h2>
			<p class="section-subtitle">
				Real apps published on Google Play and in production, built for reliability, smooth
				performance, and clean offline UX.
			</p>
		</div>

		<div class="case-grid-2col">
			{#each projects as project (project.id)}
				<ProjectCard {project} />
			{/each}
		</div>
	</div>
</section>
