export interface BilingualText {
    fr: string;
    en: string;
}

export interface NavLink {
    label: BilingualText;
    href: string;
}

export const siteContent = {
    nav: {
        brand: { fr: 'YLCD / ASBL', en: 'YLCD / ASBL' },
        links: [
            { label: { fr: 'À propos', en: 'About' }, href: '#about' },
            { label: { fr: 'Domaines', en: 'Domains' }, href: '#domains' },
            { label: { fr: 'Programme', en: 'Program' }, href: '#program' },
            { label: { fr: 'Contact', en: 'Contact' }, href: '#contact' },
        ] as NavLink[],
        cta: { fr: 'Rejoignez-nous', en: 'Join us' },
    },
    hero: {
        eyebrow: { fr: 'Bienvenue', en: 'Welcome' },
        title: {
            fr: 'Youth League for Community Development',
            en: 'Youth League for Community Development',
        },
        subtitle: {
            fr: 'Renforcer les jeunes grâce à l’éducation, la formation, l’accompagnement communautaire et l’action humanitaire.',
            en: 'Empowering young people through education, training, community support, and humanitarian action.',
        },
        primaryCta: { fr: 'Voir le programme', en: 'View program' },
        secondaryCta: { fr: 'Nous contacter', en: 'Contact us' },
    },
    about: {
        title: { fr: 'À propos', en: 'About' },
        description: {
            fr: 'YLCD / ASBL est une organisation à but non lucratif basée en République Démocratique du Congo, dans la province du Nord-Kivu depuis 2019. Elle accompagne les jeunes, les familles et les organisations locales à travers des formations professionnelles, un accompagnement scolaire et académique, ainsi que des interventions communautaires.',
            en: 'YLCD / ASBL is a non-profit organization based in the Democratic Republic of the Congo, in North Kivu province since 2019. It supports young people, families, and local organizations through professional training, school and academic support, and community-based interventions.',
        },
    },
    actuality: {
        title: { fr: 'Actualité', en: 'Actuality' },
        heading: {
            fr: 'Des moments de vie, des initiatives et des actions visibles.',
            en: 'Moments of life, initiatives, and visible actions.',
        },
        description: {
            fr: 'Voici quelques images marquantes qui illustrent les activités de YLCD / ASBL et l’impact de ses actions sur le terrain.',
            en: 'Here are a few striking images that illustrate YLCD / ASBL activities and the impact of its work on the ground.',
        },
        items: [
            {
                title: { fr: 'Formation communautaire', en: 'Community training' },
                description: {
                    fr: 'Une session de renforcement des compétences pour les jeunes et les membres de la communauté.',
                    en: 'A skills-building session for young people and community members.',
                },
                image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: { fr: 'Accompagnement scolaire', en: 'School support' },
                description: {
                    fr: 'Un accompagnement structuré autour de l’apprentissage, du suivi et de la motivation des élèves.',
                    en: 'Structured support focused on learning, follow-up, and student motivation.',
                },
                image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: { fr: 'Action sur le terrain', en: 'Field action' },
                description: {
                    fr: 'Des interventions concrètes au plus près des besoins des populations vulnérables.',
                    en: 'Concrete interventions close to the needs of vulnerable populations.',
                },
                image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: { fr: 'Soutien aux familles', en: 'Support for families' },
                description: {
                    fr: 'Un accompagnement pratique pour aider les familles à progresser dans leurs projets et leurs besoins quotidiens.',
                    en: 'Practical support to help families move forward in their projects and everyday needs.',
                },
                image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=900&q=80',
            },
            {
                title: { fr: 'Sensibilisation locale', en: 'Local awareness' },
                description: {
                    fr: 'Des séances de sensibilisation qui rapprochent les communautés des solutions concrètes.',
                    en: 'Awareness sessions that bring communities closer to practical solutions.',
                },
                image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=80',
            },

        ],
    },
    team: {
        title: { fr: 'Équipe', en: 'Team' },
        heading: {
            fr: 'Une équipe engagée au service des jeunes et des communautés.',
            en: 'A committed team dedicated to young people and communities.',
        },
        description: {
            fr: 'Notre équipe réunit des personnes passionnées, solidaires et mobilisées pour apporter un accompagnement concret, humain et durable.',
            en: 'Our team brings together passionate, supportive, and committed people who provide concrete, human, and lasting support.',
        },
        members: [
            {
                name: { fr: 'M. Ntabaza', en: 'Mr. Ntabaza' },
                role: { fr: 'Coordinateur', en: 'Coordinator' },
                email: 'ntabaza@ylcd.org',
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
                bio: {
                    fr: 'Il anime les actions de YLCD et veille à la cohérence des programmes avec les besoins des communautés.',
                    en: 'He leads YLCD actions and ensures the coherence of programs with community needs.',
                },
            },
            {
                name: { fr: 'Mme Amani', en: 'Mrs. Amani' },
                role: { fr: 'Responsable éducative', en: 'Education lead' },
                email: 'amani@ylcd.org',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
                bio: {
                    fr: 'Elle accompagne les jeunes dans leur parcours scolaire, académique et de formation.',
                    en: 'She supports young people in their school, academic, and training journey.',
                },
            },
            {
                name: { fr: 'M. Bashizi', en: 'Mr. Bashizi' },
                role: { fr: 'Chargé de projets', en: 'Project officer' },
                email: 'bashizi@ylcd.org',
                image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
                bio: {
                    fr: 'Il coordonne les actions terrain et garantit un suivi régulier des interventions.',
                    en: 'He coordinates field actions and ensures regular follow-up of interventions.',
                },
            },
        ],
    },
    domains: {
        title: { fr: 'Nos domaines d’intervention', en: 'Our areas of intervention' },
        items: [
            {
                title: { fr: 'Éducation : langues et métiers', en: 'Education: languages and trades' },
                description: {
                    fr: 'Anglais, français, espagnol, informatique, préparation TOEFL et enseignement à domicile ou en bureau.',
                    en: 'English, French, Spanish, computer skills, TOEFL preparation, and home or office tutoring.',
                },
            },
            {
                title: { fr: 'Accompagnement technique et conseil', en: 'Technical support and consulting' },
                description: {
                    fr: 'Appui stratégique aux ONG et aux structures locales pour renforcer leurs actions.',
                    en: 'Strategic support to NGOs and local organizations to strengthen their impact.',
                },
            },
            {
                title: { fr: 'Santé communautaire', en: 'Community health' },
                description: {
                    fr: 'Programmes de sensibilisation et de promotion de la santé au niveau communautaire.',
                    en: 'Awareness and health promotion programs at the community level.',
                },
            },
            {
                title: { fr: 'Action humanitaire', en: 'Humanitarian action' },
                description: {
                    fr: 'Interventions rapides et soutien aux populations vulnérables.',
                    en: 'Rapid response and support for vulnerable populations.',
                },
            },
            {
                title: { fr: 'Protection de l’environnement', en: 'Environmental protection' },
                description: {
                    fr: 'Actions de sensibilisation, de protection et de valorisation des ressources naturelles.',
                    en: 'Awareness, protection, and sustainable use of natural resources.',
                },
            },
            {
                title: { fr: 'Agriculture', en: 'Agriculture' },
                description: {
                    fr: 'Appui à l’agriculture familiale et à la promotion de pratiques durables.',
                    en: 'Support for family farming and promotion of sustainable practices.',
                },
            },
            {
                title: { fr: 'Promotion du genre', en: 'Gender promotion' },
                description: {
                    fr: 'Sensibilisation et accompagnement pour l’égalité et l’autonomisation.',
                    en: 'Awareness and support for equality and empowerment.',
                },
            },
        ],
    },
    program: {
        title: { fr: 'Programme spécial des vacanciers', en: 'Special holiday program' },
        intro: {
            fr: 'Les vacances ne doivent pas être une période de perte de connaissances, mais une opportunité de progression.',
            en: 'Holidays should not be a period of lost knowledge, but an opportunity for growth.',
        },
        body: {
            fr: 'YLCD, en partenariat avec le C.S AMEN, organise un programme spécial pour garder les élèves actifs et encadrés pendant les vacances.',
            en: 'YLCD, in partnership with C.S AMEN, organizes a special program to keep students active and supervised during the holidays.',
        },
        details: {
            fr: 'Début de la formation : 06/07/2026 • Horaires : 08:00–10:00 et 10:00–12:00 • Paiement : 10 $ le premier mois, 10 $ le deuxième mois, présentation publique : 5 $',
            en: 'Training starts on 06/07/2026 • Schedule: 08:00–10:00 and 10:00–12:00 • Fees: 10 $ for the first month, 10 $ for the second month, public presentation: 5 $',
        },
    },
    contact: {
        title: { fr: 'Contact', en: 'Contact' },
        description: {
            fr: 'Pour plus d’information, veuillez contacter nos équipes par téléphone.',
            en: 'For more information, please contact our team by phone.',
        },
        phones: [
            { fr: '+243 973 944 828', en: '+243 973 944 828' },
            { fr: '+243 975 355 503', en: '+243 975 355 503' },
        ],
    },
};
