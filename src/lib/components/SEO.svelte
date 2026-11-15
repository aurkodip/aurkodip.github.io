<script lang="ts">
	import { i18n } from '#lib/state/i18n.svelte';

	const title = $derived(
		i18n.currentLang === 'en'
			? 'Arkadip Dey (Aurkodip Dé) · Solutions Architect'
			: `Arkadip Dey · Solutions Architect (${i18n.currentLang.toUpperCase()})`
	);

	const description =
		'Senior Mobile Architect and Software Engineer with 12+ years of experience across Android (Kotlin, Jetpack Compose), Flutter, and backend services with Spring Boot and Python.';

	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Person',
				'@id': 'https://aurkodip.github.io/#person',
				name: 'Arkadip Dey',
				alternateName: ['Aurkodip Dé', 'Aurkodip De', 'Arkadip De'],
				jobTitle: 'Mobile Solutions Architect',
				description:
					'Mobile Solutions Architect (Kotlin, KMP, Flutter) with expertise in Spring Boot & FastAPI backend engineering. 12+ years of technical depth spanning native Android (Kotlin & Jetpack Compose), Flutter, Backend, Cloud, and enterprise SAP consulting.',
				url: 'https://aurkodip.github.io/',
				image: 'https://aurkodip.github.io/assets/aurkodip.jpg',
				email: 'mailto:aurkodip@zohomail.in',
				nationality: 'Indian',
				address: {
					'@type': 'PostalAddress',
					addressLocality: 'Kolkata',
					addressRegion: 'West Bengal',
					addressCountry: 'IN'
				},
				alumniOf: [
					{
						'@type': 'EducationalOrganization',
						name: 'Indian Statistical Institute, Kolkata',
						url: 'https://www.isical.ac.in/'
					},
					{
						'@type': 'EducationalOrganization',
						name: 'Bengal Institute of Technology, Kolkata'
					}
				],
				sameAs: ['https://www.linkedin.com/in/arkadip-dey', 'https://github.com/aurkodip'],
				knowsAbout: [
					'Mobile Solutions Architecture',
					'Native Android Development',
					'Kotlin',
					'Jetpack Compose',
					'Kotlin Multiplatform (KMP)',
					'Android SDK',
					'Flutter Development',
					'Dart Programming Language',
					'Spring Boot',
					'FastAPI',
					'Java',
					'Python',
					'PostgreSQL',
					'REST API Design',
					'On-Device AI / TensorFlow Lite',
					'SAP ABAP & ERP Architecture'
				]
			},
			{
				'@type': 'ProfessionalService',
				'@id': 'https://aurkodip.github.io/#service',
				name: 'Arkadip Dey — Mobile Engineering & Solutions Consultancy',
				url: 'https://aurkodip.github.io/',
				provider: {
					'@id': 'https://aurkodip.github.io/#person'
				},
				priceRange: '$$$',
				areaServed: {
					'@type': 'Place',
					name: 'Worldwide'
				},
				serviceType: [
					'Native Android Engineering (Kotlin / Compose)',
					'Cross-Platform Flutter Development',
					'Spring Boot Backend & API Services',
					'Mobile App Architecture & Engineering',
					'Enterprise Software Advisory',
					'AI/ML Integration & Edge Inference',
					'Codebase & Performance Audits'
				]
			}
		]
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="title" content={title} />
	<meta name="description" content={description} />
	<meta
		name="keywords"
		content="Arkadip Dey, Aurkodip Dé, Mobile Architect, Software Engineer, Android, Kotlin, Jetpack Compose, Flutter, Spring Boot, Python, Java"
	/>
	<meta name="author" content="Arkadip Dey (Aurkodip Dé)" />
	<meta
		name="robots"
		content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
	/>
	<link rel="canonical" href="https://aurkodip.github.io/" />

	<!-- Open Graph / Facebook / LinkedIn / WhatsApp -->
	<meta property="og:type" content="profile" />
	<meta property="og:url" content="https://aurkodip.github.io/" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="https://aurkodip.github.io/assets/aurkodip.jpg" />
	<meta property="og:image:width" content="956" />
	<meta property="og:image:height" content="960" />
	<meta property="og:image:alt" content="Arkadip Dey (Aurkodip Dé) - Solutions Architect" />
	<meta property="og:site_name" content="Arkadip Dey Portfolio" />
	<meta property="og:locale" content="en_US" />
	<meta property="profile:first_name" content="Arkadip" />
	<meta property="profile:last_name" content="Dey" />
	<meta property="profile:username" content="arkadip-dey" />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:url" content="https://aurkodip.github.io/" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="https://aurkodip.github.io/assets/aurkodip.jpg" />
	<meta name="twitter:image:alt" content="Arkadip Dey (Aurkodip Dé) - Solutions Architect" />

	<!-- Structured Data: JSON-LD -->
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>
