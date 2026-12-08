export interface StoryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  dateTag: string;
  aspectClass?: string;
}

export interface UnsentLetter {
  id: string;
  numberLabel: string;
  title: string;
  text: string;
  signOff: string;
}

export const storyConfig = {
  brandTitle: 'More Than Just Friends',
  senderName: 'Yours Always',
  recipientName: 'My Favourite Person',
  valentineDate: 'FEBRUARY 14',

  navigation: [
    { id: 'chapter-friendship', label: 'Our Story' },
    { id: 'chapter-memories', label: 'Memories' },
    { id: 'chapter-letter', label: 'Love Letter' },
    { id: 'chapter-proposal', label: 'Proposal' },
  ],

  opening: {
    salutation: 'To My Favourite Person...',
    subtitle: 'I have something special to tell you.',
    ctaLabel: 'Open My Surprise ❤️',
    insidePreview:
      'Every word below has been waiting quietly in the pages between us. Scroll slowly—this is our story.',
  },

  photos: {
    friendshipOne: {
      id: 'friendship-walk',
      src: '/assets/aistudio/download__5__81fdb05d.jpg',
      alt: 'Two best friends walking together down a quiet street as one playfully messes up the other’s hair',
      caption: 'Silly walks & messy hair',
      dateTag: 'Where it began',
    } satisfies StoryPhoto,

    friendshipTwo: {
      id: 'friendship-earphones',
      src: '/assets/aistudio/One_Pair_of_Earphones__Two_Hearts____ceb50e4b.jpg',
      alt: 'Two friends sitting side by side on a park bench sharing one pair of wired earphones under golden afternoon trees',
      caption: 'One pair of earphones, two hearts',
      dateTag: 'Afternoons like this',
    } satisfies StoryPhoto,

    favouriteMain: {
      id: 'favourite-sunset-rail',
      src: '/assets/aistudio/polin___colin_bridgerton___penelope_featherington___aesthetic___bridgerton___season_3___shondaland___julia_quinn___netflix_original___nicola_coughlan___luke_newton___modern___couple___ship_7aa99be7.jpg',
      alt: 'Two people leaning side by side on a deck railing watching the warm golden sunset over calm water',
      caption: 'Quiet horizons shared together',
      dateTag: 'Golden hour',
    } satisfies StoryPhoto,

    favouritePolaroid: {
      id: 'favourite-laugh',
      src: '/assets/aistudio/download__7__28033bc7.jpg',
      alt: 'Candid close-up of a young woman laughing joyfully while her partner watches her tenderly',
      caption: 'The laugh that became my favourite sound',
      dateTag: 'Candid frame',
    } satisfies StoryPhoto,

    loveHands: {
      id: 'love-holding-hands',
      src: '/assets/aistudio/download__8__0ac7ab80.jpg',
      alt: 'Close-up from above of two people walking side by side holding hands',
      caption: 'Always reaching for your hand',
      dateTag: 'Step by step',
    } satisfies StoryPhoto,

    loveSilhouette: {
      id: 'love-lake-sunset',
      src: '/assets/aistudio/download__6__05577d24.jpg',
      alt: 'Silhouette of a couple holding hands while standing beside a peaceful lake at sunset',
      caption: 'Beside you, everything feels calm',
      dateTag: 'Dusk by the water',
    } satisfies StoryPhoto,

    proposalNight: {
      id: 'proposal-fairy-lights',
      src: '/assets/aistudio/Soft_Desi_Romance_Under_Fairy_Lights____fddd2cfb.jpg',
      alt: 'Young man kneeling gently under glowing fairy lights at night while the young woman smiles shyly',
      caption: 'Under warm lights, every little gesture meant everything',
      dateTag: 'February 14',
    } satisfies StoryPhoto,
  },

  chapterOne: {
    chapterLabel: 'Chapter I · Where It Began',
    heading: 'It All Started With Friendship',
    paragraphs: [
      'Who knew that a simple friendship would become one of the most beautiful parts of my life?',
      'We started with simple conversations, silly moments, little fights, and endless laughter.',
      'I never knew that one day, you would become my favourite person.',
    ],
    handwrittenCaption: 'Little moments, unforgettable memories. ❤️',
  },

  chapterTwo: {
    chapterLabel: 'Chapter II · Favourite Person',
    heading: 'Somewhere Along the Way...',
    paragraphs: [
      'Somehow, your conversations became my favourite part of the day.',
      'Every little moment with you started feeling special.',
      'Without even realizing it, you became someone I never wanted to lose.',
    ],
  },

  chapterThree: {
    chapterLabel: 'Chapter III · The Turning Point',
    heading: 'More Than Just Friends',
    letterSalutation: 'Dearest Friend,',
    paragraphs: [
      'I never expected my best friend to become my favourite person.',
      "Every time I'm with you, everything feels a little easier.",
      "I don't need perfect days, expensive gifts, or big surprises.",
      'Your presence is enough to make all my worries disappear.',
      'You became my comfort, my happiness, and my favourite part of every day.',
      "I don't know how our story will unfold, but I know one thing...",
      'As long as I have you beside me, everything feels right. ❤️',
    ],
    finalBoldIndex: 6,
  },

  chapterFour: {
    chapterLabel: 'Chapter IV · Unspoken Notes',
    heading: 'Things I Never Said...',
    letters: [
      {
        id: 'letter-1',
        numberLabel: 'Letter I',
        title: 'You Are Special',
        text: 'You became my comfort, my happiness, and my favourite part of every day.',
        signOff: 'With all my warmth',
      },
      {
        id: 'letter-2',
        numberLabel: 'Letter II',
        title: 'My Favourite Memories',
        text: "It's not about how big the moments are. It's about how beautiful even the smallest moments become when they are shared with you.",
        signOff: 'Every little detail stays with me',
      },
      {
        id: 'letter-3',
        numberLabel: 'Letter III',
        title: 'My One Wish',
        text: "I don't know what the future holds, but I hope we continue making beautiful memories together.",
        signOff: 'Always hoping for more tomorrows',
      },
    ] satisfies UnsentLetter[],
  },

  chapterFive: {
    chapterLabel: 'Chapter V · The Proposal',
    heading: "The Question I've Been Waiting To Ask",
    paragraphs: [
      'We started as friends, became best friends, and somewhere along the way, you became someone special.',
      "I don't want our story to end with friendship.",
    ],
    proposalQuestion:
      'Can we turn this beautiful friendship into a love story? Will you be mine? ❤️',
    yesButtonLabel: 'YES ❤️',
    moreButtonLabel: 'Tell Me More 💌',
    tellMeMoreNote: {
      heading: 'One More Thing From My Heart...',
      paragraphs: [
        'For the longest time, I smiled whenever you texted, kept our inside jokes close, and pretended my heart wasn’t racing every time you looked my way.',
        'You already know my flaws, my quiet days, and my loudest laughs—and still, you stayed. Loving you didn’t arrive like thunder; it felt like finally coming home to my best friend.',
        'So whenever you are ready, my hand is right here waiting for yours.',
      ],
      signature: 'Forever your best friend, and hopefully something more.',
    },
  },

  celebration: {
    title: 'She Said Yes — Forever Begins',
    messageLines: [
      'And just like that, our friendship became the beginning of something beautiful.',
      "Here's to us, our memories, and a love story yet to be written. ❤️",
    ],
    dateStamp: 'February 14 · Our New Chapter',
  },

  music: {
    trackTitle: 'Until We Become Us',
    artistSubtitle: 'Acoustic Romantic Waltz · Instrumental',
    /**
     * Optional: replace empty string with a licensed MP3/WAV file path
     * placed inside /public/assets/music/ (e.g. '/assets/music/our-song.mp3').
     * When left empty, the player performs a gentle live Web Audio acoustic piano melody.
     */
    musicFile: '',
    suggestedTracksNote: 'Acoustic Instrumental · Custom Song Ready',
  },
};
