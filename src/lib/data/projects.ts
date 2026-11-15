export interface ProjectScreen {
	id: string;
	tabLabel: string;
	imageSrc: string;
	altText: string;
}

export interface MetricItem {
	value: string;
	label: string;
	highlight?: boolean;
}

export interface ProjectItem {
	id: string;
	title: string;
	subtitle: string;
	description: string;
	platform: string;
	role: string;
	dotColor: 'indigo' | 'green' | 'cyan' | 'purple';
	pillTag: string;
	metrics: MetricItem[];
	tags: string[];
	screens?: ProjectScreen[];
	isCustomInteractive?: boolean;
	storeUrl?: string;
	contactAnchor?: boolean;
}

export const projects: ProjectItem[] = [
	{
		id: 'viom',
		title: 'Viom · Night Sky Observer',
		subtitle: 'Viom',
		description:
			'An offline astronomy app for Android. Combines real-time 3D rendering with device sensor fusion to track constellations, planets, and cultural star lore.',
		platform: 'Android · Kotlin',
		role: '3D & Sensors',
		dotColor: 'indigo',
		pillTag: 'Live on Play Store',
		metrics: [
			{ value: '60 FPS', label: '3D Sky View', highlight: true },
			{ value: '12', label: 'Star Cultures' },
			{ value: '< 0.1°', label: 'Compass Accuracy' }
		],
		tags: ['Android Native', 'Kotlin', 'SceneView / 3D', 'Sensor Fusion', 'Offline Math'],
		screens: [
			{
				id: 'sky',
				tabLabel: 'Sky Map',
				imageSrc: '/assets/viom/viom-sky.png',
				altText: 'Viom Real-Time 3D Celestial Sky Map'
			},
			{
				id: 'nightmode',
				tabLabel: 'Night Vision',
				imageSrc: '/assets/viom/viom-nightmode.png',
				altText: 'Viom Dark-Adapted Astro Night Vision Screen'
			},
			{
				id: 'lore',
				tabLabel: 'Star Lore',
				imageSrc: '/assets/viom/viom-lore.png',
				altText: 'Viom Multi-Cultural Star Lore and Visual Filters'
			}
		],
		storeUrl: 'https://play.google.com/store/apps/details?id=com.karukol.viom'
	},
	{
		id: 'k2',
		title: 'K2 Fisheries',
		subtitle: 'K2 Fisheries',
		description:
			'An e-commerce ordering app built with Flutter. Features offline cart persistence, real-time inventory synchronization, and fast UPI checkout.',
		platform: 'Flutter · Android',
		role: 'E-Commerce',
		dotColor: 'green',
		pillTag: 'Live on Play Store',
		metrics: [
			{ value: '5×', label: 'Order Growth', highlight: true },
			{ value: '4.8★', label: 'Play Store' },
			{ value: '< 1.2s', label: 'App Launch' }
		],
		tags: ['Flutter', 'Bloc', 'REST APIs', 'UPI Payments', 'Offline Cart'],
		screens: [
			{
				id: 'home',
				tabLabel: 'Storefront',
				imageSrc: '/assets/k2/k2-home.png',
				altText: 'K2 Fisheries Storefront Screen'
			},
			{
				id: 'products',
				tabLabel: 'Catalog',
				imageSrc: '/assets/k2/k2-products.png',
				altText: 'K2 Fisheries Catalog Listing Screen'
			},
			{
				id: 'checkout',
				tabLabel: 'Checkout',
				imageSrc: '/assets/k2/k2-checkout.png',
				altText: 'K2 Fisheries Streamlined Cart Checkout Screen'
			}
		],
		storeUrl: 'https://play.google.com/store/apps/details?id=com.karukol.k2fisheries'
	},
	{
		id: 'aquaplayer',
		title: 'Aquaplayer · Music Player',
		subtitle: 'Aquaplayer',
		description:
			'A local music player app with a custom 5-band equalizer, bass boost, and fluid animations designed for low latency.',
		platform: 'Flutter · Media3',
		role: 'Audio Player',
		dotColor: 'cyan',
		pillTag: 'Live on Play Store',
		metrics: [
			{ value: '192kHz', label: 'Audio Output' },
			{ value: '< 5ms', label: 'Audio Latency', highlight: true },
			{ value: '120Hz', label: 'Smooth UI' }
		],
		tags: ['Flutter', 'Dart', 'Media3', 'Audio Architecture', 'Equalizer DSP'],
		screens: [
			{
				id: 'player',
				tabLabel: 'Player',
				imageSrc: '/assets/aquaplayer/aqua-player.png',
				altText: 'Aquaplayer Now Playing Screen'
			},
			{
				id: 'equalizer',
				tabLabel: 'EQ Lab',
				imageSrc: '/assets/aquaplayer/aqua-equalizer.png',
				altText: 'Aquaplayer 5-Band Studio Equalizer Screen'
			},
			{
				id: 'library',
				tabLabel: 'Library',
				imageSrc: '/assets/aquaplayer/aqua-library.png',
				altText: 'Aquaplayer Offline Music Library Screen'
			}
		],
		storeUrl: 'https://play.google.com/store/apps/details?id=com.karukol.aquaplayer'
	},
	{
		id: 'vectrafit',
		title: 'VectraFit · Fitness Tracking',
		subtitle: 'VectraFit Live Vitals',
		description:
			'A privacy-first fitness app that runs machine learning models directly on the device, calculating vitals and activity without sending user data to cloud servers.',
		platform: 'Android · Jetpack Compose',
		role: 'Health & ML',
		dotColor: 'purple',
		pillTag: 'On-Device AI',
		metrics: [
			{ value: '< 5ms', label: 'On-Device Model', highlight: true },
			{ value: '100%', label: 'Private & Offline' },
			{ value: '0', label: 'Cloud Dependency' }
		],
		tags: ['Kotlin', 'Jetpack Compose', 'TensorFlow Lite', 'Room DB', 'Coroutines'],
		isCustomInteractive: true,
		contactAnchor: true
	}
];
