/**
 * The tarot deck in the About section: one entry per card.
 * `stock` is the back, `face` the front. `pattern` picks the line art in TarotDeck.module.css.
 * A few symbols end in \uFE0E so phones draw them as text, not emoji.
 */
export type TarotCard = {
  fact: string;
  symbol: string;
  pattern: 'arch' | 'diamond' | 'halo' | 'orbit' | 'petal';
  stock: string;
  ink: string;
  rule: string;
  face: string;
};

export const tarotCards: TarotCard[] = [
  {
    fact: 'I grew up in a log cabin in the woods, just a few miles from the beach.',
    symbol: '✳\uFE0E',
    pattern: 'arch',
    stock: '#30263b',
    ink: '#d7bfdf',
    rule: '#9479ac',
    face: '#26202e',
  },
  {
    fact: 'I hate the cold, but somehow love skiing and snowboarding.',
    symbol: '❄\uFE0E',
    pattern: 'diamond',
    stock: '#262b40',
    ink: '#bdcce9',
    rule: '#7f91b7',
    face: '#222735',
  },
  {
    fact: 'My Spanish is at an intermediate level, and I recently completed 60 hours of in-person classes. Still a work in progress!',
    symbol: '☉',
    pattern: 'halo',
    stock: '#3b293b',
    ink: '#ecd1bd',
    rule: '#b08a92',
    face: '#2b202b',
  },
  {
    fact: 'I love painting and drawing, especially when I need a break from screens.',
    symbol: '✿',
    pattern: 'petal',
    stock: '#39283e',
    ink: '#e2b9e7',
    rule: '#ad85b0',
    face: '#2c2032',
  },
  {
    fact: 'One of my favorite ways to unwind is a good sauna circuit. Bonus points if there’s a cold plunge.',
    symbol: '☾',
    pattern: 'orbit',
    stock: '#25333a',
    ink: '#bcd8d5',
    rule: '#779c9d',
    face: '#202b30',
  },
  {
    fact: 'My first job was at an ice cream shop. I’m pretty sure I ate more than I sold.',
    symbol: '✺',
    pattern: 'halo',
    stock: '#372e39',
    ink: '#e8d8ad',
    rule: '#a99b70',
    face: '#2c252d',
  },
  {
    fact: 'One of my favorite travel experiences was hiking Acatenango volcano overnight near Antigua, Guatemala, and watching the neighboring volcano erupt.',
    symbol: '✴\uFE0E',
    pattern: 'diamond',
    stock: '#3c262f',
    ink: '#ecc0ae',
    rule: '#b07b83',
    face: '#2e2028',
  },
  {
    fact: 'I’ve met some awesome people and pets by housesitting around the world.',
    symbol: '❋',
    pattern: 'petal',
    stock: '#33253d',
    ink: '#d9c3ee',
    rule: '#9c82b0',
    face: '#272032',
  },
  {
    fact: 'I’ve conducted usability testing with actual toddlers.',
    symbol: '✦',
    pattern: 'arch',
    stock: '#2c2842',
    ink: '#c7bee9',
    rule: '#9285ba',
    face: '#232037',
  },
  {
    fact: 'I’m a much better designer than I am a surfer (for now).',
    symbol: '◈',
    pattern: 'orbit',
    stock: '#283641',
    ink: '#bad4e6',
    rule: '#7898ae',
    face: '#202c35',
  },
  {
    fact: 'Japanese is one of my favorite cuisines, and I’m always on the hunt for good ramen and sushi.',
    symbol: '✽',
    pattern: 'petal',
    stock: '#3c2a39',
    ink: '#e6c1d3',
    rule: '#b186a3',
    face: '#2d222e',
  },
  {
    fact: 'I love electronic music and those rare live music experiences that feel almost transcendent.',
    symbol: '✶',
    pattern: 'halo',
    stock: '#30223f',
    ink: '#e1c3f0',
    rule: '#ad84c7',
    face: '#281c35',
  },
  {
    fact: 'I’m a big believer in being a beginner at something, no matter your age.',
    symbol: '✧',
    pattern: 'diamond',
    stock: '#322c43',
    ink: '#d1c5e6',
    rule: '#9b88b5',
    face: '#29243a',
  },
  {
    fact: 'I love creative writing and often use it to make sense of my experiences. I’m currently working on starting a Substack.',
    symbol: '☽',
    pattern: 'arch',
    stock: '#2f2538',
    ink: '#d6bedf',
    rule: '#977ba7',
    face: '#251e30',
  },
  {
    fact: 'I have a habit of turning my everyday frustrations into app ideas.',
    symbol: '✹',
    pattern: 'orbit',
    stock: '#30393b',
    ink: '#d6e2b9',
    rule: '#95a179',
    face: '#262e2e',
  },
];
