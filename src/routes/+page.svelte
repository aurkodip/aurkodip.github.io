<script lang="ts">
	import SEO from '#lib/components/SEO.svelte';
	import Header from '#lib/components/Header.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import WorkSection from '#lib/components/WorkSection.svelte';
	import ServicesSection from '#lib/components/ServicesSection.svelte';
	import ExperienceSection from '#lib/components/ExperienceSection.svelte';
	import ContactSection from '#lib/components/ContactSection.svelte';
	import Footer from '#lib/components/Footer.svelte';
</script>

<SEO />
<Header />

<main>
	<Hero />
	<WorkSection />
	<ServicesSection />
	<ExperienceSection />
	<ContactSection />
</main>

<Footer />
