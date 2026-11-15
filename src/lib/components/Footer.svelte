<script lang="ts">
	import { i18n } from '#lib/state/i18n.svelte';

	const currentYear = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="section-container footer-inner">
		<div class="footer-left">
			<p class="footer-brand">
				© 2025–{currentYear}
				<span class="brand-highlight">Aurkodip Dé</span> (Arkadip Dey) ·
				<span>{i18n.t('footer_location')}</span>
			</p>
			<p class="footer-sub">{i18n.t('footer_desc')}</p>
		</div>
		<div class="footer-right">
			<a href="#home" class="back-to-top">Back to top ↑</a>
		</div>
	</div>
</footer>
