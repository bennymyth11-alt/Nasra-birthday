export const NAV_ITEMS = [
  { id: 'beginning', label: 'The Beginning', emoji: '🌷' },
  { id: 'birthday', label: 'Your Birthday Corner', emoji: '🎀' },
  { id: 'quiz', label: 'A Little Quiz', emoji: '🤨' },
  { id: 'unsaid', label: 'Things I Never Said', emoji: '💌' },
  { id: 'playground', label: 'Play & Bloom', emoji: '🎮' },
  { id: 'letter', label: 'One Last Surprise', emoji: '🎁' },
];

export const QUIZ_QUESTIONS = [
  {
    question: 'Who is responsible for making this unnecessarily long website?',
    options: [
      { text: 'Bannu, obviously.', reaction: 'Correct! And Bannu spent way too much time picking the exact shade of pastel pink. 🌷' },
      { text: 'Someone else.', reaction: 'Excuse me?? Who else would put this much chaotic effort into a birthday gift? 😭' },
      { text: 'A random internet stranger.', reaction: 'A random internet stranger who knows your birthday and calls you annoying? Sure, Nasra. 💀' },
    ],
  },
  {
    question: 'Who deserves an award for being unnecessarily annoying?',
    options: [
      { text: 'Nasra.', reaction: 'First place trophy unlocked! 🏆 (Still my favourite though.)' },
      { text: 'Also Nasra.', reaction: 'Back-to-back champion, undefeated streak. 👏' },
      { text: 'Definitely Nasra.', reaction: 'The judges didn’t even need to deliberate. 10/10 accuracy. 🎀' },
    ],
  },
  {
    question: "What happens if Nasra doesn't enjoy this website?",
    options: [
      { text: 'She gets another 50 paragraphs.', reaction: 'Typing them up in Google Docs as we speak... ✍️😭' },
      { text: 'Bannu starts complaining.', reaction: 'You will literally hear about this until next January 1st. 📢' },
      { text: 'Both of the above.', reaction: 'Wise choice. You know the consequences well. 😌🌷' },
    ],
  },
  {
    question: "What is today's most important event?",
    options: [
      { text: "New Year's Day.", reaction: 'Nice try, the calendar can wait in line today. 🗓️' },
      { text: "Nasra's birthday.", reaction: 'EXACTLY. Fireworks across the entire planet are obviously just for you. 🎆' },
      { text: 'Both, but Nasra gets priority.', reaction: 'Diplomatic and 100% factual. Main character energy confirmed. ✨' },
    ],
  },
  {
    question: 'Who is the official owner of this birthday website?',
    options: [
      { text: 'Nasra.', reaction: 'Signed, sealed, and delivered exclusively to you. 💌' },
      { text: 'The flowers.', reaction: 'Okay fair, the tulips do pay rent here, but it’s still yours. 🌸' },
      { text: "Bannu's hard work.", reaction: 'Bannu’s hard work officially belongs to Nasra today! 🎀' },
    ],
  },
  {
    question: 'What is the correct response to this website?',
    options: [
      { text: 'Awwww.', reaction: 'Mission accomplished!! Cue the confetti! 🎉' },
      { text: 'This is so cute.', reaction: 'Wait until you see the letter at the end... 🌷' },
      { text: 'BANNNUUU 😭', reaction: 'I can literally hear this message through the screen. 😭💕' },
    ],
  },
  {
    question: 'How much effort went into this website?',
    options: [
      { text: 'A little.', reaction: 'A LITTLE?! Look at the mini-game I literally coded for you, Nasra! 😭🌷' },
      { text: 'An unreasonable amount.', reaction: 'Completely unreasonable, and I would do it all over again. ✨' },
      { text: 'More than necessary, obviously.', reaction: 'Because you deserve more than the bare minimum on your birthday! 🎀' },
    ],
  },
  {
    question: 'What should Nasra do today?',
    options: [
      { text: 'Smile.', reaction: 'Non-negotiable rule #1 for January 1st. 😊' },
      { text: 'Enjoy herself.', reaction: 'Eat good food, take cute pictures, and soak it all in! 🎂' },
      { text: 'Stop being cute and go enjoy her birthday.', reaction: 'Impossible first half, mandatory second half. Go celebrate! 🌸' },
    ],
  },
  {
    question: 'Who is wishing Nasra the happiest birthday?',
    options: [
      { text: 'Bannu.', reaction: 'Loudest birthday wish in the room! 🎉' },
      { text: 'Bannu again.', reaction: 'Yes, you’re getting it in surround sound. 🌷' },
      { text: 'Bannu, for the third time.', reaction: 'And here is a fourth one just in case: HAPPY BIRTHDAY NASRAAA! 💛' },
    ],
  },
  {
    question: 'What is the ultimate birthday rule?',
    options: [
      { text: 'No sadness allowed today.', reaction: 'Strictly banned by order of this website. 🚫☁️' },
      { text: 'Enjoy every little moment.', reaction: 'Every laugh, every wish, every tiny good thing today. ✨' },
      { text: 'All of the above.', reaction: 'Gold star student! Now go have the best birthday ever! 🌟🌷' },
    ],
  },
];

export const INTERACTIVE_CARDS = [
  {
    id: 'annoying',
    question: "Do you admit that you're a little annoying?",
    yesLabel: 'Yes, okay fine 😅',
    noLabel: "No, I'm not annoying",
    yesReply: 'Finally, some honesty in this world. 🌷✨',
    noReply: 'DENIAL IS A SERIOUS CONDITION, NASRA. 😭',
    dodgeNo: true,
  },
  {
    id: 'smiling',
    question: 'Are you smiling right now?',
    yesLabel: 'Maybe a little 😊',
    noLabel: 'Nope, straight face 😐',
    yesReply: 'Good!! Keep that smile on for the rest of the day! 🌸',
    noReply: 'Lies detected!! Try clicking that again without smiling, I dare you. 🤨',
    dodgeNo: true,
  },
  {
    id: 'expect',
    question: 'Did you expect an entire website?',
    yesLabel: 'Honestly, yes 😌',
    noLabel: 'Not at all!! 😳',
    yesReply: 'Oh so you already knew Bannu is extra? Respect. 💀🌷',
    noReply: 'Surpriseee!! You deserve a whole little universe of your own. 🎀',
    dodgeNo: false,
  },
  {
    id: 'promise',
    question: 'Do you promise to enjoy your birthday?',
    yesLabel: 'I promise! 🎂',
    noLabel: 'Let me think...',
    yesReply: 'Pinky promise locked in. Good food and good vibes only today! ✨',
    noReply: 'There is nothing to think about! Clicking Yes is legally required today. 😭',
    dodgeNo: true,
  },
  {
    id: 'adventures',
    question: 'Are you ready for another year of adventures?',
    yesLabel: 'Bring it on! 🌟',
    noLabel: 'Only if there are snacks 🍟',
    yesReply: 'Here’s to new memories, big wins, and endless random laughs! 🎆',
    noReply: 'Valid condition. Snacks and great memories officially approved! 🌸',
    dodgeNo: false,
  },
];

export const UNSAID_PARAGRAPHS = [
  'Sometimes in the middle of jokes, teasing, and everyday conversations, we forget to pause and say the simple, honest things out loud. Today felt like the right moment to slow down and say them properly.',
  'Having you in my life has genuinely made ordinary days brighter. Your presence has a quiet way of turning random conversations into moments I actually look forward to and remember.',
  'I am truly grateful for our friendship — for the comfort of talking without overthinking, for the laughter that comes out of nowhere, and for every small memory we have built along the way.',
  'More than anything, I hope you chase every single dream you carry in your heart. You have so much warmth, strength, and potential inside you, and I genuinely want to see you achieve everything you work towards.',
  'My wish for you is simple: peaceful mornings, genuine happiness, steady growth, people who treat you kindly, and beautiful opportunities that surprise you when you least expect them.',
  'If you ever forget for even a second, let this page remind you — you are deeply valued, you matter more than you realise, and you deserve to be celebrated wholeheartedly today and always.',
];

export const STARLIGHT_JAR_NOTES = [
  { tag: 'April Fact 🌷', text: 'Still convinced April was one of the luckiest months just because our paths crossed.' },
  { tag: 'Birthday Dare 🎂', text: 'Eat your absolute favourite food today and refuse to share even a single bite.' },
  { tag: 'Certified Truth ✨', text: 'Being born on January 1st means the whole world literally counts down to your birthday.' },
  { tag: 'Honest Note 💌', text: 'Our random, completely pointless conversations are genuinely some of my favourite moments.' },
  { tag: 'New Year Prophecy 🔮', text: 'This year is bringing you big wins, peaceful days, and at least 100 moments where you laugh way too hard.' },
  { tag: 'Important Reminder 🌸', text: 'Never shrink yourself or doubt your potential — you are capable of way more than you think.' },
  { tag: 'Playful Warning 😭', text: 'If you stop being slightly annoying this year, I am filing an official complaint.' },
  { tag: 'Birthday Dare 📸', text: 'Take at least 3 great photos today — future you will be glad you captured this chapter.' },
  { tag: 'Friendship Badge 🏆', text: 'Awarded to Nasra for making ordinary days feel significantly better just by being herself.' },
  { tag: 'Midnight Wish 🌠', text: 'Whatever quiet dream you have not told anyone about yet — I genuinely hope it comes true this year.' },
];

export const LETTER_PARAGRAPHS = [
  'Hi Nasraaa! 🌷',
  'Wishing you the happiest birthday everrr! And a very happy New Year too!',
  "First of all, I hope you're having the most wonderful day because today is literally YOUR day. I guess we met sometime in April, and honestly, I'm genuinely glad that our paths crossed. It's funny how some people just become a meaningful part of your life without you even realising how much their presence comes to mean.",
  "You're genuinely one of my favourite people, and I truly value our friendship and everything we've shared with each other. Every conversation, every random moment, every silly interaction, and all those little things that might seem ordinary to anyone else somehow make the kind of memories that are worth keeping.",
  "I hope you never stop chasing the things you dream about. I genuinely wish to see you achieve everything you've been working towards, step by step, at your own pace. May you find opportunities that excite you, people who truly appreciate your heart, experiences that teach you something beautiful, and unexpected happiness in the quietest corners of your days.",
  'I hope this new chapter of your life brings you nothing but wonderful things. I wish you endless laughter, peaceful days, beautiful memories, good health, success, quiet confidence, and the courage to go after everything your heart wants without second-guessing yourself.',
  "Never underestimate how much potential you have or how many beautiful things life still has waiting for you. Keep growing, keep learning, keep being unapologetically yourself, and most importantly, don't forget to slow down and enjoy the little moments along the way.",
  'I hope today reminds you of how special you are and how much you deserve to be celebrated. Take plenty of pictures, eat something delicious, laugh a little louder, make some beautiful memories, and soak in every single moment of your day.',
  "And please, don't ever change the annoying little things that make you YOU. 😭",
  'Once again, happiest birthday, Nasraaa! I hope this year treats you so kindly and beautifully, and I hope all those little wishes you keep quietly to yourself eventually become your reality.',
  "I'm genuinely grateful for this friendship, and I hope we continue making more memories and having countless random conversations in the year ahead.",
  'Enjoy your dayyyy, have the most amazing year ahead, and never forget to smile!',
];