// Single source of truth per il grafo identità JSON-LD del sito.
// Person (Cristiano Pusca) + Organization (BPDA) + Book + WebSite, collegati per @id.
export const identityGraph = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Person',
			'@id': 'https://cristianopusca.com/#cristiano-pusca',
			name: 'Cristiano Pusca',
			url: 'https://cristianopusca.com/',
			image: 'https://cristianopusca.com/cristiano-pusca.jpg',
			jobTitle: 'Analista comportamentale certificato',
			description:
				'Analista comportamentale certificato e consulente aziendale per PMI, sul campo nelle vendite dal 1988. Ideatore del Metodo BEDo (Being, Doing).',
			worksFor: { '@id': 'https://cristianopusca.com/#bpda' },
			founder: { '@id': 'https://cristianopusca.com/#bpda' },
			knowsAbout: [
				'Analisi comportamentale',
				'Assessment PDA',
				'Metodo BEDo',
				'Reti vendita B2B',
				'Organizzazione team PMI',
			],
			sameAs: ['https://www.linkedin.com/in/cristianopusca/'],
		},
		{
			'@type': 'Organization',
			'@id': 'https://cristianopusca.com/#bpda',
			name: 'BPDA S.R.L.',
			url: 'https://cristianopusca.com/',
			founder: { '@id': 'https://cristianopusca.com/#cristiano-pusca' },
			vatID: 'IT04993860263',
			taxID: '04993860263',
			email: 'cristiano@be-do.it',
			telephone: '+393408217120',
			address: {
				'@type': 'PostalAddress',
				streetAddress: 'Vicolo XX Settembre, 11',
				postalCode: '31100',
				addressLocality: 'Treviso',
				addressRegion: 'TV',
				addressCountry: 'IT',
			},
			contactPoint: {
				'@type': 'ContactPoint',
				telephone: '+393408217120',
				email: 'cristiano@be-do.it',
				contactType: 'sales',
				areaServed: 'IT',
				availableLanguage: 'Italian',
			},
		},
		{
			'@type': 'Book',
			'@id': 'https://cristianopusca.com/#libro-la-fiducia',
			name: 'LA FIDUCIA, conditio sine qua non',
			author: { '@id': 'https://cristianopusca.com/#cristiano-pusca' },
			inLanguage: 'it',
		},
		{
			'@type': 'WebSite',
			'@id': 'https://cristianopusca.com/#website',
			url: 'https://cristianopusca.com/',
			name: 'Cristiano Pusca',
			inLanguage: 'it',
			publisher: { '@id': 'https://cristianopusca.com/#bpda' },
		},
	],
};
