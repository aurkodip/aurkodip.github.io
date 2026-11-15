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
		dateKey: 'exp_date_1',
		companyKey: 'exp_company_1',
		roleKey: 'exp_role_1',
		descKey: 'exp_desc_1',
		defaultDate: 'Jul 2021 — Present',
		defaultCompany: 'Independent',
		defaultRole: 'Solutions Architect',
		defaultDesc:
			'Engineering native Android and cross-platform Flutter applications for startups and product companies. Developing companion backend services and REST APIs with Spring Boot and Python.'
	},
	{
		dateKey: 'exp_date_2',
		companyKey: 'exp_company_2',
		roleKey: 'exp_role_2',
		descKey: 'exp_desc_2',
		defaultDate: 'Jan 2018 — Mar 2021 · 3 yrs 3 mos',
		defaultCompany: 'Freelance',
		defaultRole: 'SAP Consultant',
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
			'Techno-functional consulting for enterprise software implementations. Worked on complex systems, integrations, and large-scale deployments.',
		tagClass: 'accenture'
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
