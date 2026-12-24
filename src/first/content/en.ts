import type { Content } from "./types";

export const en: Content = {
  locale: "en",
  dir: "ltr",
  meta: {
    title: "M7 Academy | EA FC esports coaching in the UAE",
    description:
      "An esports academy for EA FC. Coaching for kids, teens and adults, in a supervised place parents can trust.",
  },
  brand: "M7 Academy",
  brandWord: "Academy",
  skip: "Skip to content",
  nav: {
    label: "Main",
    items: [
      { href: "#lesson", label: "Try a lesson" },
      { href: "#levels", label: "Levels" },
      { href: "#rules", label: "For parents" },
      { href: "#faq", label: "Questions" },
    ],
    book: "Book a trial",
    open: "Open menu",
    close: "Close menu",
    switchTo: { href: "/design-1", label: "العربية", lang: "ar" },
  },
  ministry: {
    text: "Sponsored and validated by the UAE Ministry of Economy and Tourism",
    reference: "Ministry reference",
  },
  hero: {
    title: ["Who", "wears", "the\u00a07?"],
    what: "M7 Academy is an esports academy for EA\u00a0FC.",
    who: "We coach kids, teens and adults, in a safe place parents can trust.",
    player: "Player's name",
    playerPlaceholder: "Type a first name",
    names: ["Khalid", "Maryam", "Noor"],
    book: "Book a trial session",
    bookFor: "for {name}",
    whatsapp: "Ask us on WhatsApp",
  },
  lesson: {
    title: "Learn one move before you book.",
    lead: "This is how we teach. First the idea, then the buttons, then you try it.",
    tabsLabel: "Choose a move",
    controller: "Controller. Press the buttons to play the move.",
    buttons: { cross: "Cross", circle: "Circle", triangle: "Triangle", square: "Square" },
    gamepad: "Got a controller plugged in? It works here too.",
    watch: "Watch the run…",
    held: "Holding {key}. Now press the other button.",
    holdFirst: "Right button, but press {key} first to hold it.",
    wrong: "Not that one. The lit buttons are the ones to press.",
    goal: "Goal!",
    goalLine: "That's the move. Same buttons in a real match.",
    next: "Next move",
    again: "Play it again",
    done: "Three moves, three goals. Now imagine a full hour.",
    book: "Book a trial session",
    drills: [
      {
        id: "oneTwo",
        name: "One-two",
        idea: "Pass, then keep running. The ball comes back to you behind the defender.",
        press: "Hold L1 and press Cross",
        xbox: "LB and A on Xbox",
        description:
          "Player 10 passes to player 9, keeps running past the defender, and gets the ball back in the space behind.",
      },
      {
        id: "through",
        name: "Through ball",
        idea: "Play the ball into the space, not to the player.",
        press: "Press Triangle",
        xbox: "Y on Xbox",
        description:
          "Player 10 plays the ball between two defenders and player 7 runs on to it behind the defence.",
      },
      {
        id: "finesse",
        name: "Finesse shot",
        idea: "Cut inside to open the angle, then bend it around the keeper.",
        press: "Hold R1 and press Circle",
        xbox: "RB and B on Xbox",
        description:
          "Player 11 cuts inside past the defender and curls the ball around the goalkeeper into the far corner.",
      },
    ],
  },
  lineup: {
    title: "Eleven things we coach.",
    lead: "Winning at EA\u00a0FC takes more than fast thumbs. This is the team we build in every player.",
    lines: [
      { name: "Goal", skills: [{ number: 1, name: "Staying calm" }] },
      {
        name: "Defence",
        skills: [
          { number: 3, name: "Switching players" },
          { number: 5, name: "Closing lanes" },
          { number: 4, name: "Timing the tackle" },
          { number: 2, name: "Playing out" },
        ],
      },
      {
        name: "Midfield",
        skills: [
          { number: 8, name: "Passing" },
          { number: 6, name: "Tactics" },
          { number: 10, name: "Through balls" },
        ],
      },
      {
        name: "Attack",
        skills: [
          { number: 11, name: "Skill moves" },
          { number: 9, name: "Finishing" },
          { number: 7, name: "Dribbling" },
        ],
      },
    ],
  },
  levels: {
    title: "Start where you are.",
    lead: "Groups are split by age and level, so nobody is out of their depth.",
    items: [
      {
        id: "start",
        name: "Start",
        body: "New to EA\u00a0FC, or only ever played for fun. We begin with moving, passing and the buttons that matter.",
        cta: "Book a beginner session",
        alt: "Two hands holding a red controller.",
      },
      {
        id: "improve",
        name: "Improve",
        body: "Playing a lot but stuck at the same level. We watch your matches back and fix one habit at a time.",
        cta: "Book a session to improve",
        alt: "Two people with controllers in front of a football game on a TV.",
      },
      {
        id: "compete",
        name: "Compete",
        body: "Getting ready for tournaments. Tactics, pressure, and keeping your head after you concede.",
        cta: "Book tournament training",
        alt: "A player in a headset, thinking, with his hand on his chin.",
      },
      {
        id: "oneToOne",
        name: "One-to-one",
        body: "One coach, one player and a plan built around them. Parents are welcome to sit in.",
        cta: "Book one-to-one",
        alt: "Two people side by side in front of a football game in a dark room.",
      },
    ],
  },
  session: {
    title: "One hour. Then it's full time.",
    lead: "Every session has a start, a break and an end, so you always know when they'll be done.",
    unit: "min",
    imageAlt: "A hand putting down a black game controller.",
    stages: [
      { from: 0, name: "Warm-up", body: "Hands, eyes and a few easy passes." },
      { from: 10, name: "The lesson", body: "One move, taught slowly, then repeated until it sticks." },
      { from: 30, name: "Half-time", body: "Controllers down. Water, a stretch and a rest for the eyes." },
      { from: 35, name: "The match", body: "They try the move in a real match while the coach watches." },
      { from: 55, name: "Final whistle", body: "What worked, and one thing to practise before next time." },
    ],
  },
  rules: {
    title: "Some things get a straight red.",
    lead: "You know the game they play. These are the rules of the place they play it.",
    imageAlt: "A hand holding up a red card.",
    off: [
      {
        name: "Chat with strangers",
        card: "Chat with strangers",
        body: "Online voice and text chat are off. Players talk to their coach and to each other, in the room.",
      },
      {
        name: "In-game purchases",
        card: "In-game purchases",
        body: "No packs, no points and no saved bank cards on academy consoles.",
      },
      {
        name: "Playing unsupervised",
        card: "Playing alone",
        body: "There is always a coach in the room while kids are playing.",
      },
    ],
    onTitle: "And these happen every time.",
    on: [
      {
        name: "Parents are welcome",
        body: "Sit in on any of your child's sessions, for as long as you like. Just tell the coach when you arrive.",
      },
      { name: "A real break", body: "At half-time everyone puts the controller down, stands up and drinks some water." },
      { name: "A note to you", body: "A short message after each session: what they worked on and what comes next." },
    ],
    note: "Have a rule of your own? Tell us when you book, and we'll agree it with you before the first session.",
  },
  faq: {
    title: "Parents ask us",
    items: [
      {
        q: "Isn't this just playing video games?",
        a: "No. In each session players learn one skill, practise it, try it in a match and hear back from the coach. It's built like any other sports training.",
      },
      { q: "What ages do you take?", a: "From 6 years old, up to teens and adults. Groups are split by age and by level." },
      {
        q: "Do they need their own console?",
        a: "No, we have the consoles and controllers. If they're used to their own controller, they can bring it.",
      },
      { q: "Can I stay and watch?", a: "Yes, at any of your child's sessions. Just tell the coach when you arrive." },
      {
        q: "Where are you, and what does it cost?",
        a: "Ask us on WhatsApp before you agree to a time. We'll tell you the location, the price (including the trial), the group size and who the coach is.",
      },
      {
        q: "How do I book?",
        a: "Fill in the short form below. It opens WhatsApp with your message ready to send, and we reply there to agree on a time.",
      },
    ],
  },
  booking: {
    title: "Your turn.",
    lead: "Tell us who's coming and we'll suggest a time on WhatsApp. If the player is under 18, a parent or guardian should fill this in.",
    imageAlt: "A hand holding out a black game controller.",
    name: "Your name",
    namePlaceholder: "Parent or adult player",
    nameError: "Enter your name so we know who we're talking to.",
    player: "Player's first name",
    playerPlaceholder: "The name on the shirt",
    age: "Player's age",
    ages: [
      { value: "6-9", label: "6 to 9" },
      { value: "10-13", label: "10 to 13" },
      { value: "14-17", label: "14 to 17" },
      { value: "18+", label: "18 or over" },
    ],
    level: "Level",
    levels: [
      { id: "unsure", label: "Not sure yet" },
      { id: "start", label: "Start" },
      { id: "improve", label: "Improve" },
      { id: "compete", label: "Compete" },
      { id: "oneToOne", label: "One-to-one" },
    ],
    note: "Anything the coach should know",
    notePlaceholder: "Console, favourite formation or house rules",
    optional: "optional",
    submit: "Continue on WhatsApp",
    opened: "WhatsApp opened in a new tab. Press send there to reach us.",
    privacy:
      "This site doesn't store what you type. It opens in WhatsApp and reaches us only when you press send there. If the player has a health condition, please tell the coach directly instead of writing it here.",
    message: {
      greeting: "Hello M7 Academy, I'd like to book a trial session.",
      name: "Name",
      player: "Player",
      age: "Player's age",
      level: "Level",
      note: "Notes",
    },
    quick: "Hello M7 Academy, I have a question.",
  },
  footer: {
    tagline: "EA\u00a0FC esports coaching for kids, teens and adults.",
    store: "Visit M7 Store",
    links: "Site",
    rights: "All rights reserved.",
    disclaimer:
      "M7 Academy is not affiliated with, sponsored by or endorsed by Electronic Arts, Sony or Microsoft. EA SPORTS FC, PlayStation and Xbox are trademarks of their owners.",
    photos: "Photos from Unsplash. The people shown are not academy players or staff.",
  },
  notFound: {
    title: "That one went out of play.",
    body: "The page you were looking for isn't here.",
    home: "Back to the home page",
  },
};
