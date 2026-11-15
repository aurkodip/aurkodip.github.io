<script lang="ts">
	import { i18n } from '#lib/state/i18n.svelte';
	import { reveal } from '#lib/actions/reveal';
</script>

<section id="contact" class="contact-section">
	<div class="section-container">
		<div class="contact-inner">
			<div class="section-header center-header" use:reveal>
				<span class="section-kicker">CONTACT</span>
				<h2 class="contact-tagline">{i18n.t('contact_tagline')}</h2>
				<p class="contact-sub">
					{i18n.t('contact_sub')}
				</p>
			</div>

			<!-- Executive Contact Card -->
			<div class="executive-contact-card" use:reveal>
				<div class="ecc-header">
					<div class="ecc-badge">
						<span class="status-pulse-dot"></span>
						<span>Available for Projects &amp; Consulting</span>
					</div>
					<h3 class="ecc-title">Get in Touch</h3>
					<p class="ecc-desc">Direct email to Arkadip. I typically respond within 24 hours.</p>
					<a href="mailto:aurkodip@zohomail.in" class="ecc-email-pill">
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
							<path
								d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
							></path>
							<polyline points="22,6 12,13 2,6"></polyline>
						</svg>
						<span>aurkodip@zohomail.in</span>
					</a>
				</div>

				<div class="ecc-icons-row">
					<a
						href="mailto:aurkodip@zohomail.in?subject=Mobile%20Architecture%20%26%20Consulting%20Inquiry"
						class="ecc-icon-btn btn-email"
						aria-label="Direct Email"
						title="Direct Email: aurkodip@zohomail.in"
					>
						<svg
							width="22"
							height="22"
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
						class="ecc-icon-btn btn-linkedin"
						aria-label="Professional Network (LinkedIn)"
						title="LinkedIn: linkedin.com/in/arkadip-dey"
					>
						<svg
							width="22"
							height="22"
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
						class="ecc-icon-btn btn-github"
						aria-label="Code Repositories (GitHub)"
						title="GitHub: github.com/aurkodip"
					>
						<svg
							width="22"
							height="22"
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
</section>
