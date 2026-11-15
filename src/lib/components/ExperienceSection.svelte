<script lang="ts">
	import { i18n } from '#lib/state/i18n.svelte';
	import { experiences, educationList } from '#lib/data/experience';
	import { reveal } from '#lib/actions/reveal';
</script>

<section id="experience" class="experience-section">
	<div class="section-container">
		<div class="section-header" use:reveal>
			<span class="section-kicker">BACKGROUND</span>
			<h2 class="section-title">{i18n.t('section_experience')}</h2>
			<p class="section-subtitle">
				A decade-long track record across mobile engineering, backend architecture, and enterprise
				software.
			</p>
		</div>

		<!-- Work Experience Timeline -->
		<div class="timeline-container" use:reveal>
			<div class="timeline-line"></div>

			{#each experiences as exp}
				<div class="timeline-entry">
					<div class="timeline-marker"></div>
					<div class="timeline-card">
						<div class="tl-meta-header">
							<span class="tl-date">{i18n.t(exp.dateKey)}</span>
							<span class="tl-company-tag {exp.tagClass || ''}">
								{i18n.t(exp.companyKey)}
							</span>
						</div>
						<h3 class="tl-role">{i18n.t(exp.roleKey)}</h3>
						<p class="tl-desc">
							{i18n.t(exp.descKey)}
						</p>
					</div>
				</div>
			{/each}
		</div>

		<!-- Academic Foundation Cards -->
		<div class="edu-grid" use:reveal style="margin-top: 3.5rem;">
			{#each educationList as edu}
				<div class="edu-card">
					<div class="edu-institution-tag">{edu.institutionTag}</div>
					<div class="edu-badge">{i18n.t(edu.badgeKey)}</div>
					<h3 class="edu-degree">{@html i18n.t(edu.degreeKey)}</h3>
					<div class="edu-institution">{i18n.t(edu.institutionKey)}</div>
					<div class="edu-period">{i18n.t(edu.periodKey)}</div>
				</div>
			{/each}
		</div>
	</div>
</section>
