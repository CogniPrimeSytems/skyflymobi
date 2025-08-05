
import { Ticket } from "lucide-react";


export const news = [
  {
    id: 1,
    slug: 'big-win-against-rivals',
    title: 'Highlanders Secure a Big Win Against Rivals in Derby Thriller',
    summary: 'A last-minute goal from Sipho Dlamini gave Mbabane Highlanders a dramatic 2-1 victory over their city rivals.',
    content: 'The atmosphere was electric at Somhlolo National Stadium as the two giants of Eswatini football clashed. The Highlanders dominated possession early on, creating several chances but failing to convert. Against the run of play, the rivals struck first with a swift counter-attack in the 35th minute. The second half saw a relentless Highlanders attack, finally rewarded with an equalizer from a powerful header by Themba Mabuza in the 75th minute. Just as the match seemed destined for a draw, Sipho Dlamini latched onto a through ball and fired home a spectacular winner in stoppage time, sending the home fans into a frenzy.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'soccer celebration',
    date: '2024-05-18T18:00:00Z',
    category: 'Match Report',
  },
  {
    id: 2,
    slug: 'new-striker-signing',
    title: 'Club Announces Signing of Star Striker Philani Mkhonto',
    summary: 'Mbabane Highlanders have completed the signing of prolific striker Philani Mkhonto on a three-year deal from Nsingizini Hotspurs.',
    content: 'The club is thrilled to announce the arrival of Philani Mkhonto. Known for his clinical finishing and aerial ability, Mkhonto was the league\'s top scorer last season with 20 goals. "I am excited to join this historic club and can\'t wait to play in front of the amazing fans at Somhlolo. Gwaza Nkunzi!" Mkhonto said at his unveiling at the Royal Ranch.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'player signing',
    date: '2024-05-15T12:00:00Z',
    category: 'Transfer News',
  },
  {
    id: 3,
    slug: 'youth-academy-success',
    title: 'Youth Academy Shines in National Youth League',
    summary: 'The U-19 team, the "Bull Pups", has won the National Youth League, showcasing the bright future of the club.',
    content: 'Our U-19 squad has brought home the National Youth League trophy after a fantastic season, culminating in a 3-0 victory in the final match against Young Buffaloes Youth. This achievement is a testament to the hard work of the players, coaches, and staff at our Royal Ranch youth academy.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'youth team',
    date: '2024-05-12T15:00:00Z',
    category: 'Club News',
  },
];

export const matches = [
  {
    id: 1,
    homeTeam: 'Mbabane Highlanders',
    awayTeam: 'Manzini Wanderers',
    score: '2-1',
    status: 'Full Time',
    date: '2024-05-18T16:00:00Z',
    venue: 'Somhlolo National Stadium',
  },
  {
    id: 2,
    homeTeam: 'Mbabane Highlanders',
    awayTeam: 'Green Mamba',
    score: '1-1',
    status: 'Full Time',
    date: '2024-05-11T16:00:00Z',
    venue: 'Somhlolo National Stadium',
  },
  {
    id: 5,
    homeTeam: 'Mbabane Highlanders',
    awayTeam: 'Mbabane Swallows',
    score: '1-0',
    status: 'Live',
    date: '2024-05-22T16:00:00Z',
    venue: 'Somhlolo National Stadium',
  },
  {
    id: 3,
    homeTeam: 'Mbabane Highlanders',
    awayTeam: 'Royal Leopards',
    score: 'TBC',
    status: 'Upcoming',
    date: '2024-05-25T16:00:00Z',
    venue: 'Somhlolo National Stadium',
  },
  {
    id: 4,
    homeTeam: 'Young Buffaloes',
    awayTeam: 'Mbabane Highlanders',
    score: 'TBC',
    status: 'Upcoming',
    date: '2024-06-01T16:00:00Z',
    venue: 'Killarney Sports Field',
  },
];

export const players = [
    {
        id: 1,
        name: 'Sipho Dlamini',
        position: 'Forward',
        number: 10,
        imageUrl: 'https://placehold.co/400x400.png',
        imageHint: 'male athlete',
        bio: 'A clinical finisher and team leader, Sipho has been with the club for 5 seasons and is a fan favorite, known for his clutch goals in important matches. He came up through the Highlanders youth ranks.',
        stats: { 'Appearances': 120, 'Goals': 45, 'Assists': 30 },
        form: ['W', 'W', 'D', 'W', 'L'],
        matchHistory: [
            { opponent: 'Manzini Wanderers', result: '2-1', performance: '1 Goal' },
            { opponent: 'Green Mamba', result: '1-1', performance: 'Assist' },
            { opponent: 'Mbabane Swallows', result: '1-0', performance: '90 Mins' },
            { opponent: 'Denver Sundowns', result: '3-1', performance: '2 Goals' },
        ],
        registrationStatus: 'Approved',
        upcomingMatches: [3, 4],
        currentMatch: 5,
    },
    {
        id: 2,
        name: 'Themba Mabuza',
        position: 'Midfielder',
        number: 8,
        imageUrl: 'https://placehold.co/400x400.png',
        imageHint: 'male soccer',
        bio: 'The engine of the team, Themba is known for his tireless work rate and precise passing. He controls the tempo of the game from the middle of the park.',
        stats: { 'Appearances': 150, 'Goals': 15, 'Assists': 50 },
        form: ['W', 'D', 'D', 'W', 'W'],
        matchHistory: [
            { opponent: 'Manzini Wanderers', result: '2-1', performance: '90 Mins' },
            { opponent: 'Green Mamba', result: '1-1', performance: '1 Assist' },
            { opponent: 'Mbabane Swallows', result: '1-0', performance: '90 Mins' },
            { opponent: 'Denver Sundowns', result: '3-1', performance: '90 Mins' },
        ],
        registrationStatus: 'Approved',
        upcomingMatches: [3, 4],
        currentMatch: 5,
    },
    {
        id: 3,
        name: 'Bongani Shongwe',
        position: 'Defender',
        number: 5,
        imageUrl: 'https://placehold.co/400x400.png',
        imageHint: 'athlete portrait',
        bio: 'A rock at the back, Bongani is a commanding presence in defense, feared by opposing strikers. His leadership is crucial for organizing the backline.',
        stats: { 'Appearances': 140, 'Tackles': 250, 'Clean Sheets': 60 },
        form: ['W', 'D', 'W', 'W', 'L'],
        matchHistory: [
            { opponent: 'Manzini Wanderers', result: '2-1', performance: 'Solid Defending' },
            { opponent: 'Green Mamba', result: '1-1', performance: '90 Mins' },
            { opponent: 'Mbabane Swallows', result: '1-0', performance: 'Clean Sheet' },
            { opponent: 'Denver Sundowns', result: '3-1', performance: '90 Mins' },
        ],
        registrationStatus: 'Pending',
        upcomingMatches: [3, 4],
        currentMatch: null,
    },
    {
        id: 4,
        name: 'Khanyakwezwe Shabalala',
        position: 'Goalkeeper',
        number: 1,
        imageUrl: 'https://placehold.co/400x400.png',
        imageHint: 'goalkeeper action',
        bio: 'An agile and brave goalkeeper, Khanyakwezwe has made countless crucial saves for the team. He is known for his excellent shot-stopping and command of the penalty area.',
        stats: { 'Appearances': 110, 'Saves': 350, 'Clean Sheets': 55 },
        form: ['D', 'W', 'W', 'L', 'W'],
        matchHistory: [
            { opponent: 'Manzini Wanderers', result: '2-1', performance: '3 Saves' },
            { opponent: 'Green Mamba', result: '1-1', performance: '5 Saves' },
            { opponent: 'Mbabane Swallows', result: '1-0', performance: 'Clean Sheet' },
            { opponent: 'Denver Sundowns', result: '3-1', performance: '4 Saves' },
        ],
        registrationStatus: 'Approved',
        upcomingMatches: [3, 4],
        currentMatch: 5,
    },
    {
        id: 5,
        name: 'Jabulani Dube',
        position: 'Midfielder',
        number: 14,
        imageUrl: 'https://placehold.co/400x400.png',
        imageHint: 'soccer player',
        bio: 'A young, energetic winger with a promising future, known for his blistering pace and dribbling skills.',
        stats: { 'Appearances': 25, 'Goals': 3, 'Assists': 5 },
        form: ['W', 'L', 'W', 'D', 'W'],
        matchHistory: [],
        registrationStatus: 'Not Registered',
        upcomingMatches: [],
        currentMatch: null,
    },
    {
        id: 6,
        name: 'Musa Dlamini',
        position: 'Defender',
        number: 4,
        imageUrl: 'https://placehold.co/400x400.png',
        imageHint: 'defender soccer',
        bio: 'A versatile defender who can play across the backline, Musa is known for his strong tackling and reading of the game.',
        stats: { 'Appearances': 80, 'Tackles': 150, 'Clean Sheets': 30 },
        form: ['W', 'W', 'D', 'L', 'W'],
        matchHistory: [],
        registrationStatus: 'Approved',
        upcomingMatches: [3, 4],
        currentMatch: 5,
    },
    {
        id: 7,
        name: 'Philani Mkhonto',
        position: 'Forward',
        number: 9,
        imageUrl: 'https://placehold.co/400x400.png',
        imageHint: 'forward soccer',
        bio: 'The latest star signing, Philani is a proven goalscorer with a powerful shot and excellent positioning. He is expected to lead the line this season.',
        stats: { 'Appearances': 0, 'Goals': 0, 'Assists': 0 },
        form: ['W', 'W', 'W', 'W', 'W'],
        matchHistory: [],
        registrationStatus: 'Approved',
        upcomingMatches: [3, 4],
        currentMatch: null,
    },
    {
        id: 8,
        name: 'Linda Msibi',
        position: 'Midfielder',
        number: 22,
        imageUrl: 'https://placehold.co/400x400.png',
        imageHint: 'midfielder action',
        bio: 'A creative attacking midfielder with great vision and passing ability. Linda is the key to unlocking stubborn defenses.',
        stats: { 'Appearances': 95, 'Goals': 20, 'Assists': 40 },
        form: ['W', 'D', 'L', 'W', 'W'],
        matchHistory: [],
        registrationStatus: 'Approved',
        upcomingMatches: [3, 4],
        currentMatch: 5,
    }
];

export const products = [
    {
        id: 1,
        name: 'Home Jersey 2024/25',
        price: 799.99,
        imageUrl: 'https://placehold.co/600x600.png',
        imageHint: 'soccer jersey',
        category: 'Jerseys',
    },
    {
        id: 2,
        name: 'Club Scarf',
        price: 249.99,
        imageUrl: 'https://placehold.co/600x600.png',
        imageHint: 'team scarf',
        category: 'Accessories',
    },
    {
        id: 3,
        name: 'Team Beanie',
        price: 199.99,
        imageUrl: 'https://placehold.co/600x600.png',
        imageHint: 'winter hat',
        category: 'Headwear',
    },
     {
        id: 4,
        name: 'Away Jersey 2024/25',
        price: 799.99,
        imageUrl: 'https://placehold.co/600x600.png',
        imageHint: 'white jersey',
        category: 'Jerseys',
    },
];

export const socialPosts = [
    {
        id: 1,
        content: 'Great result today! The team showed amazing spirit to get the win. Thanks to all the fans for your incredible support! #EzimnyamaNgenkani',
        timestamp: '2024-05-18T19:00:00Z',
        imageUrl: '/g.png',
        imageHint: 'fans celebrating'
    },
    {
        id: 2,
        content: 'Final preparations ahead of the big derby this weekend. The squad is focused and ready to go! 🔥 #MbabaneHighlanders',
        timestamp: '2024-05-17T14:30:00Z',
        imageUrl: '/g.png',
        imageHint: 'team training'
    },
    {
        id: 3,
        content: 'We are delighted to welcome our new signing, John Doe! He will wear the number 9 shirt. Welcome to the family, John! #WelcomeJohn',
        timestamp: '2024-05-15T13:00:00Z',
        imageUrl: '/g.png',
        imageHint: 'player signing'
    },
];

export const clubHistory = {
  timeline: [
    { year: 1952, event: "Club Founded", description: "Mbabane Highlanders Football Club was established by a group of passionate football lovers in the Msunduza township of Mbabane." },
    { year: 1980, event: "First League Title", description: "The club wins its first-ever Premier League of Eswatini title, marking the beginning of a golden era under the leadership of local visionaries." },
    { year: 2000, event: "Swazi Bank Cup Victory", description: "A memorable victory in the Swazi Bank Cup final brings more silverware to the trophy cabinet, defeating rivals Mbabane Swallows in a tense final." },
    { year: 2009, event: "CAF Champions League Participation", description: "The club represents Eswatini in the CAF Champions League, competing against the best in Africa and gaining valuable continental experience." },
    { year: 2022, event: "70th Anniversary", description: "Mbabane Highlanders celebrates 70 years of rich history, community, and footballing excellence with events throughout the year." },
  ],
  legends: [
    { id: 101, name: "Thabo 'Cool' Nxumalo", period: "1980-1990", position: "Midfielder", achievement: "A midfield maestro who led the team to multiple league titles with his visionary play and impeccable passing range." },
    { id: 102, name: "Sabelo 'Sikhali' Ndzinisa", period: "2010-2018", position: "Forward", achievement: "A prolific goalscorer and club's modern-era top scorer, known for his lethal finishing inside the box." },
    { id: 103, name: "Sibusiso 'The Wall' Mamba", period: "2000-2012", position: "Defender", achievement: "Legendary captain and central defender known for his uncompromising defensive prowess and leadership on and off the pitch." },
  ]
};

export const liveMatchEvents = [
    { time: 15, type: 'yellow-card', player: 'Themba Mabuza', description: 'Foul on the halfway line.' },
    { time: 28, type: 'goal', player: 'Sipho Dlamini', description: 'Header from a corner kick!' },
    { time: 44, type: 'yellow-card', player: 'Player (Swallows)', description: 'Late challenge.' },
];

export const liveChatMessages = [
    { id: 1, user: { name: 'Fan123', avatar: 'https://placehold.co/100x100.png' }, message: 'Come on Highlanders! 🔥' },
    { id: 2, user: { name: 'Supporter_Z', avatar: 'https://placehold.co/100x100.png' }, message: 'What a GOAL by Sipho! Ngenkani!' },
    { id: 3, user: { name: 'Inkunzi', avatar: 'https://placehold.co/100x100.png' }, message: 'We are looking strong today.' },
];

export const notifications = [
  { id: 1, icon: 'goal', message: "Goal! Sipho Dlamini scores against Mbabane Swallows.", time: "2 mins ago" },
  { id: 2, icon: 'ticket', message: "Tickets for the match against Royal Leopards are now on sale.", time: "1 hour ago" },
  { id: 3, icon: 'news', message: "New article: 'Highlanders Secure a Big Win Against Rivals in Derby Thriller'", time: "5 hours ago" },
]
