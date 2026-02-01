export interface Game {
  id: string;
  name: string;
  image: string;
  category: 'slot' | 'live' | 'sport' | 'crash' | 'card' | 'special';
  provider: 'JILI' | 'PG' | 'Evolution' | 'Spribe' | 'Other' | '9Wickets';
}

export const games: Game[] = [
  {
    id: 'spribe-aviator',
    name: 'Aviator',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-JILI-Crash-Aviator.webp', // Placeholder URL pattern
    category: 'crash',
    provider: 'Spribe'
  },
  {
    id: 'jili-teen-patti',
    name: 'Teen Patti',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-JILI-Table-Teen-Patti.webp', // Placeholder
    category: 'card',
    provider: 'JILI'
  },
  {
    id: '9wickets-cricket',
    name: 'Cricket Exchange',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-JILI-Sport-Cricket.webp', // Placeholder
    category: 'sport',
    provider: '9Wickets'
  },
  {
    id: 'jili-10-sparkling-crown',
    name: '10 Sparkling Crown',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-JILI-10-Sparkling-Crown.webp',
    category: 'slot',
    provider: 'JILI'
  },
  {
    id: 'pg-treasures-of-aztec',
    name: 'Treasures of Aztec',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-PG-Treasures-of-Aztec.webp',
    category: 'slot',
    provider: 'PG'
  },
  {
    id: 'jili-fortune-gems-2',
    name: 'Fortune Gems 2',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-JILI-Fortune-Gems-2.webp',
    category: 'slot',
    provider: 'JILI'
  },
  {
    id: 'pg-fortune-rabbit',
    name: 'Fortune Rabbit',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-PG-Fortune-Rabbit.webp',
    category: 'slot',
    provider: 'PG'
  },
  {
    id: 'jili-money-coming',
    name: 'Money Coming',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-Jili-Money-Coming.webp',
    category: 'slot',
    provider: 'JILI'
  },
  {
    id: 'pg-wild-bandito',
    name: 'Wild Bandito',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-PG-Wild-Bandito.webp',
    category: 'slot',
    provider: 'PG'
  },
  {
    id: 'jili-boxing-king',
    name: 'Boxing King',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-Jili-Boxing-King.webp',
    category: 'slot',
    provider: 'JILI'
  },
  {
    id: 'jili-golden-empire',
    name: 'Golden Empire',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-JILI-Golden-Rmpire.webp',
    category: 'slot',
    provider: 'JILI'
  },
  {
    id: 'pg-caishen-wins',
    name: 'Caishen Wins',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-PG-Caishen-Wins.webp',
    category: 'slot',
    provider: 'PG'
  },
  {
    id: 'jili-crazy-777',
    name: 'Crazy 777',
    image: 'https://d204vpor8h38p3.cloudfront.net/Game_Image/287x200_webp/Online-Casino-Slot-Game-Jili-Crazy-Seven.webp',
    category: 'slot',
    provider: 'JILI'
  }
];
