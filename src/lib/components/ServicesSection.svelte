<script lang="ts">
	import { i18n } from '#lib/state/i18n.svelte';
	import { reveal } from '#lib/actions/reveal';
</script>

<section id="services" class="services-section">
	<div class="section-container">
		<div class="section-header" use:reveal>
			<span class="section-kicker">CAPABILITIES</span>
			<h2 class="section-title">{i18n.t('section_services')}</h2>
			<p class="section-subtitle">
				Full-cycle mobile and backend development, from initial concept to store release and
				scaling.
			</p>
		</div>

		<div class="services-grid">
			<!-- Service 1: Mobile App Development -->
			<div class="service-card" use:reveal>
				<div class="svc-header">
					<div class="svc-icon-box">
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
							<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
							<polyline points="2 17 12 22 22 17"></polyline>
							<polyline points="2 12 12 17 22 12"></polyline>
						</svg>
					</div>
					<span class="svc-tag">0 TO 1</span>
				</div>
				<h3 class="svc-title">Mobile App Development</h3>
				<p class="svc-desc">
					Building complete, reliable apps for Android and iOS. Covers architecture setup, responsive
					UI implementation, user authentication, offline caching, payment integration, and App Store
					/ Google Play submissions.
				</p>
				<div class="svc-pills">
					<span>Android &amp; iOS</span>
					<span>Flutter</span>
					<span>Kotlin</span>
					<span>Firebase &amp; Supabase</span>
					<span>Payment Gateway</span>
					<span>Store Publishing</span>
				</div>
			</div>

			<!-- Service 2: Native Android Engineering -->
			<div class="service-card" use:reveal>
				<div class="svc-header">
					<div class="svc-icon-box">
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
							<rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
							<line x1="12" y1="18" x2="12.01" y2="18"></line>
						</svg>
					</div>
					<span class="svc-tag">NATIVE APPS</span>
				</div>
				<h3 class="svc-title">Native Android Engineering</h3>
				<p class="svc-desc">
					Kotlin-first development with Jetpack Compose, Coroutines, and modern architecture
					patterns. Focused on fluid responsiveness, clean code separation, and reliable background
					synchronization.
				</p>
				<div class="svc-pills">
					<span>Kotlin</span>
					<span>Jetpack Compose</span>
					<span>Clean Architecture</span>
					<span>Coroutines &amp; Flow</span>
					<span>Room Database</span>
					<span>Offline-First</span>
				</div>
			</div>

			<!-- Service 3: Codebase Audits & Backend APIs -->
			<div class="service-card" use:reveal>
				<div class="svc-header">
					<div class="svc-icon-box">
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
							<circle cx="12" cy="12" r="10"></circle>
							<polyline points="12 6 12 12 16 14"></polyline>
						</svg>
					</div>
					<span class="svc-tag">BACKEND &amp; ADVISORY</span>
				</div>
				<h3 class="svc-title">Codebase Audits &amp; Backend APIs</h3>
				<p class="svc-desc">
					Independent technical consulting backed by 12+ years of software engineering. Profiling UI
					bottlenecks, upgrading legacy systems, and engineering clean REST APIs with Spring Boot and
					Python.
				</p>
				<div class="svc-pills">
					<span>Performance Profiling</span>
					<span>Spring Boot</span>
					<span>Python / FastAPI</span>
					<span>Code Reviews</span>
					<span>On-Device ML</span>
					<span>Cloud APIs</span>
				</div>
			</div>
		</div>

		<!-- Curated Tech Stack & Toolkit Strip -->
		<div class="capabilities-stack-strip" use:reveal>
			<div class="css-group">
				<span class="css-label">Mobile Development</span>
				<div class="css-tags">
					<span class="sk-tag highlight">Kotlin</span>
					<span class="sk-tag highlight">Android Native</span>
					<span class="sk-tag highlight">Jetpack Compose</span>
					<span class="sk-tag highlight">Flutter</span>
					<span class="sk-tag">Dart</span>
					<span class="sk-tag">Clean Architecture</span>
				</div>
			</div>
			<div class="css-group">
				<span class="css-label">Backend &amp; Cloud</span>
				<div class="css-tags">
					<span class="sk-tag highlight">Spring Boot</span>
					<span class="sk-tag highlight">FastAPI</span>
					<span class="sk-tag highlight">Java</span>
					<span class="sk-tag">Python</span>
					<span class="sk-tag">PostgreSQL</span>
					<span class="sk-tag">REST APIs</span>
				</div>
			</div>
			<div class="css-group">
				<span class="css-label">Analytics &amp; ML</span>
				<div class="css-tags">
					<span class="sk-tag highlight">ISI Kolkata Postgrad</span>
					<span class="sk-tag highlight">TensorFlow Lite</span>
					<span class="sk-tag">NumPy / Pandas</span>
					<span class="sk-tag">Statistical Modeling</span>
				</div>
			</div>
		</div>
	</div>
</section>
