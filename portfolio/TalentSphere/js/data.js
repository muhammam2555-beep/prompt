/**
 * data.js
 * Generates 50 random elite professional profiles for TalentNexus Global
 */

const categories = [
    { name: 'Aerospace Engineering', skills: ['Orbital Trajectory Design', 'Next-Gen Propulsion', 'Satellite Architecture'] },
    { name: 'AI Development', skills: ['Neural Network Architecture', 'Generative AI Tuning', 'Quantum ML Models'] },
    { name: 'Digital Architecture', skills: ['High-Frequency Trading Infra', 'Zero-Trust Security', 'Distributed Cloud Systems'] },
    { name: 'Surgical Consultancy', skills: ['Robotic Surgery Protocol', 'Neuro-Surgical Strategy', 'Biomedical Implants'] },
    { name: 'Luxury Brand Marketing', skills: ['High-Net-Worth Acquisition', 'Global PR Strategy', 'Experiential Retail Design'] }
];

const firstNames = [
    "Alexander", "Isabella", "Julian", "Sophia", "Mateo", "Valentina", "Arthur", "Elena", "Lucas", "Aria",
    "Roman", "Chloe", "Leo", "Mia", "Sebastian", "Amelia", "Kai", "Layla", "Felix", "Zoe",
    "Maximilien", "Aurora", "Finn", "Stella", "Oliver", "Maya", "Elias", "Nora", "Ezra", "Luna",
    "Asher", "Mila", "Silas", "Eleanor", "Jude", "Grace", "Rowan", "Lily", "Miles", "Hazel",
    "Jasper", "Violet", "Gideon", "Iris", "Atticus", "Ivy", "August", "Cora", "Theo", "Ruby"
];

const lastNames = [
    "Sterling", "Sinclair", "Vance", "Mercer", "Kensington", "Hawthorne", "Prescott", "Winslow", "Fairchild", "Whitmore",
    "Gallagher", "Harrington", "Donovan", "Fitzgerald", "Montague", "Beaumont", "Dupont", "Rossi", "Bianchi", "Kowalski",
    "Novak", "Dubois", "Moreau", "Leroy", "Simon", "Michel", "Lefebvre", "Rousseau", "Blanc", "Guérin",
    "Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker", "Schulz", "Hoffmann",
    "Yamamoto", "Nakamura", "Kobayashi", "Kato", "Yoshida", "Yamada", "Sasaki", "Yamaguchi", "Matsumoto", "Inoue"
];

const locations = [
    "London, UK", "Dubai, UAE", "Islamabad, PK", "New York, USA", "Tokyo, JP",
    "Singapore, SG", "Zurich, CH", "San Francisco, USA", "Paris, FR", "Berlin, DE"
];

const generateFullBio = (name, category, location, powerSkill) => {
    return `${name} is an elite consultant based in ${location}, specializing in ${category}. With a reputation for delivering world-class results, they leverage deep expertise in ${powerSkill} to architect transformative solutions for high-profile clients globally. Their approach synthesizes cutting-edge methodology with rigorous execution, making them a highly sought-after strategist in their demographic.`;
};

function generateProfiles(count) {
    const profiles = [];
    for (let i = 0; i < count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const name = `${firstName} ${lastName}`;
        const gender = Math.random() > 0.5 ? 'men' : 'women';
        const imageId = Math.floor(Math.random() * 99);
        const headshot = `https://randomuser.me/api/portraits/${gender}/${imageId}.jpg`;

        const categoryObj = categories[Math.floor(Math.random() * categories.length)];
        const category = categoryObj.name;
        const powerSkill = categoryObj.skills[Math.floor(Math.random() * categoryObj.skills.length)];
        const location = locations[Math.floor(Math.random() * locations.length)];

        // Elite status: Top tier rating and experience
        const rating = (Math.random() * 0.3 + 4.7).toFixed(1); // 4.7 to 5.0
        const experience = Math.floor(Math.random() * 10) + 7; // 7 to 16 years
        // AI Verification: ~40% have blue check and AI stamp
        const isVerified = Math.random() > 0.6;

        profiles.push({
            id: `TN-${1000 + i}`,
            name: name,
            headshot: headshot,
            category: category,
            powerSkill: powerSkill,
            location: location,
            rating: rating,
            isVerified: isVerified,
            fullBio: generateFullBio(name, category, location, powerSkill),
            experienceYears: experience,
            projectsCompleted: Math.floor(Math.random() * 100) + 20
        });
    }
    return profiles;
}

const professionalData = generateProfiles(50);
