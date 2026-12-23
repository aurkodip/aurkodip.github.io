export interface TimelineItem {
	dateKey: string;
	companyKey: string;
	roleKey: string;
	descKey: string;
	defaultDate: string;
	defaultCompany: string;
	defaultRole: string;
	defaultDesc: string;
	tagClass?: string;
}

export interface EducationItem {
	institutionTag: string;
	badgeKey: string;
	degreeKey: string;
	institutionKey: string;
	periodKey: string;
	defaultBadge: string;
	defaultDegree: string;
	defaultInstitution: string;
	defaultPeriod: string;
}

export const experiences: TimelineItem[] = [
	{
		dateKey: 'exp_karukol_date',
		companyKey: 'exp_karukol_company',
		roleKey: 'exp_karukol_role',
		descKey: 'exp_karukol_desc',
		defaultDate: 'Jul 2026 — Present',
		defaultCompany: 'Karukol Studios',
		defaultRole: 'Software Engineer',
		defaultDesc:
			'Building privacy-first, offline-capable mobile applications and studio products on Android with Kotlin and Jetpack Compose.'
	},
	{
		dateKey: 'exp_date_1',
		companyKey: 'exp_company_1',
		roleKey: 'exp_role_1',
		descKey: 'exp_desc_1',
		defaultDate: 'Jun 2021 — Present',
		defaultCompany: 'Freelance',
		defaultRole: 'Information Technology Consultant',
		defaultDesc:
			'Mobile application development with Kotlin/Compose and Flutter; backend services using Spring Boot, Flask, FastAPI, Firebase, and Supabase; plus Unity, WordPress, Shopify, and Moodle.'
	},
	{
		dateKey: 'exp_nic_date',
		companyKey: 'exp_nic_company',
		roleKey: 'exp_nic_role',
		descKey: 'exp_nic_desc',
		defaultDate: 'May 2025 — Jul 2025 · 3 mos',
		defaultCompany: 'National Informatics Centre, MeitY',
		defaultRole: 'Intern',
		defaultDesc:
			'Software engineering internship at the National Informatics Centre (MeitY) in Giridih, Jharkhand, India.'
	},
	{
		dateKey: 'exp_date_2',
		companyKey: 'exp_company_2',
		roleKey: 'exp_role_2',
		descKey: 'exp_desc_2',
		defaultDate: 'Jan 2018 — Mar 2021 · 3 yrs 3 mos',
		defaultCompany: 'Freelance',
		defaultRole: 'Enterprise Resources Planning Consultant',
		defaultDesc:
			'Enterprise software consulting covering ABAP development, data integrations, and enterprise mobility solutions across diverse client environments.'
	},
	{
		dateKey: 'exp_date_3',
		companyKey: 'exp_company_3',
		roleKey: 'exp_role_3',
		descKey: 'exp_desc_3',
		defaultDate: 'Jan 2015 — Nov 2017 · 2 yrs 11 mos',
		defaultCompany: 'Accenture',
		defaultRole: 'SAP Techno-Functional Consultant',
		defaultDesc:
			'SAP deployment in Azure (Kolkata), MII & MM implementation at Usha Martin (Jharkhand), and MM, EHS, ABAP & BASIS implementation at OPGC (Odisha).',
		tagClass: 'accenture'
	},
	{
		dateKey: 'exp_oxytech_date',
		companyKey: 'exp_oxytech_company',
		roleKey: 'exp_oxytech_role',
		descKey: 'exp_oxytech_desc',
		defaultDate: 'Jun 2014 — Jan 2015 · 8 mos',
		defaultCompany: 'Oxytech Technology Solutions',
		defaultRole: 'PHP Developer',
		defaultDesc: 'Web application development in PHP in Kolkata, West Bengal, India.'
	}
];

export const educationList: EducationItem[] = [
	{
		institutionTag: 'ISI KOLKATA',
		badgeKey: 'edu_badge_1',
		degreeKey: 'edu_degree_1',
		institutionKey: 'edu_institution_1',
		periodKey: 'edu_period_1',
		defaultBadge: 'Postgraduate',
		defaultDegree: 'Statistical Methods & Analytics',
		defaultInstitution: 'Indian Statistical Institute, Kolkata',
		defaultPeriod: 'July 2024 — July 2025'
	},
	{
		institutionTag: 'BIT KOLKATA',
		badgeKey: 'edu_badge_2',
		degreeKey: 'edu_degree_2',
		institutionKey: 'edu_institution_2',
		periodKey: 'edu_period_2',
		defaultBadge: 'Undergraduate',
		defaultDegree: 'Bachelor of Technology — Information Technology',
		defaultInstitution: 'Bengal Institute of Technology, Kolkata',
		defaultPeriod: '2010 — 2014'
	}
];
