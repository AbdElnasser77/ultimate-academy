import type { Content } from "./types";

export const en: Content = {
  locale: "en",
  dir: "ltr",
  meta: {
    title: "M7 Academy | EA FC coaching in the UAE, from age 6",
    description:
      "An esports academy in the UAE that coaches kids, teens and adults at EA FC. See what we offer, what happens in a session and how to book a trial.",
  },
  brand: "M7 Academy",
  brandWord: "Academy",
  skip: "Skip to content",
  nav: {
    label: "Main",
    open: "Open menu",
    close: "Close menu",
    items: [
      { href: "#about", label: "About us" },
      { href: "#offer", label: "What we offer" },
      { href: "#faq", label: "FAQs" },
      { href: "#contact", label: "Contact" },
    ],
    switchTo: { href: "/", label: "العربية", lang: "ar" },
  },
  ministry: {
    text: "Sponsored and validated by the UAE Ministry of Economy and Tourism",
    reference: "Ministry reference",
  },
  hero: {
    slides: [
      {
        title: "EA\u00a0FC, with a coach.",
        lead: "M7 is an esports academy in the UAE. We coach kids, teens and adults at the football video game, in a supervised room where parents can stay.",
        photoAlt: "Two people holding controllers, playing a football game on a big screen.",
      },
      {
        title: "See your child improve.",
        lead: "Esports is like any other sport: it takes commitment, discipline and steady work to get better. You can follow your child's progress session by session.",
        photoAlt: "Two people seen from behind, facing a football video game on a big screen.",
      },
      {
        title: "Start at any level.",
        lead: "Four ways to train, from your first match to tournaments, in a group or one-to-one. Consoles and controllers are provided.",
        photoAlt: "Two hands holding a red controller.",
      },
    ],
    book: "Book a trial session",
    offer: "What we offer",
    controls: "Choose a slide",
    pause: "Stop the slides changing",
    play: "Let the slides change",
  },
  about: {
    title: "About us",
    lead: "We teach EA\u00a0FC the way you'd teach any sport: one skill at a time, with a coach watching.",
    body: [
      "M7 Academy comes from the people behind M7 Store. Players train on consoles in our room, in groups split by age and level.",
      "For parents, the rules are simple. There is always a coach in the room. Online chat and in-game purchases are off. You can stay and watch your child's sessions, and you get a short message after each one.",
    ],
    photoAlt: "A player wearing a gaming headset, thinking about his next move.",
    facts: [
      { label: "Ages", value: "From 6, up to teens and adults" },
      { label: "Session", value: "60 minutes, with a break after 30" },
      { label: "Equipment", value: "Consoles and controllers are provided" },
    ],
    groupSize: "Group size",
    price: "Price",
  },
  offer: {
    title: "What we offer",
    lead: "Four ways to train. Not sure which one?",
    trial: "Book a trial and the coach will help you choose.",
    items: [
      {
        name: "Start",
        for: "New to EA\u00a0FC, or only ever played for fun.",
        body: "Moving, passing and the buttons that matter.",
      },
      {
        name: "Improve",
        for: "Playing a lot, but stuck at the same level.",
        body: "We watch your matches back and fix one habit at a time.",
      },
      {
        name: "Compete",
        for: "Getting ready for tournaments.",
        body: "Tactics, pressure, and keeping your head after you concede.",
      },
      {
        name: "One-to-one",
        for: "Any level.",
        body: "The whole hour with one coach, on a plan made for you.",
      },
    ],
  },
  hour: {
    title: "What happens in a session",
    lead: "Every session follows the same five steps, so parents know when to come back.",
    minutes: "{from}–{to} min",
    stages: [
      { from: 0, to: 10, name: "Warm-up", body: "Hands, eyes and a few easy passes." },
      { from: 10, to: 30, name: "The lesson", body: "One skill, taught slowly, then repeated until it sticks." },
      { from: 30, to: 35, name: "Half-time", body: "Controllers down. Water, a stretch and a rest for the eyes.", rest: true },
      { from: 35, to: 55, name: "The match", body: "Players try it in a match while the coach watches." },
      { from: 55, to: 60, name: "Final whistle", body: "What worked, and one thing to practise before next time." },
    ],
  },
  faq: {
    title: "FAQs",
    lead: "Something else on your mind?",
    ask: "Ask us on WhatsApp",
    items: [
      {
        q: "Isn't this just playing video games?",
        a: "No. In each session players learn one skill, practise it, try it in a match and hear back from the coach. It's built like any other sports training.",
      },
      {
        q: "Where are you, and what does it cost?",
        a: "Ask us on WhatsApp before you agree to a time. We'll tell you the location, the price (including the trial), the group size and who the coach is.",
      },
      {
        q: "Can they talk to strangers online?",
        a: "No. Voice and text chat are off. Players talk to their coach and to each other, in the room.",
      },
      {
        q: "Will they be asked to buy anything in the game?",
        a: "No. There are no packs, no points and no saved bank cards on academy consoles.",
      },
      {
        q: "Do they need their own console?",
        a: "No, we have the consoles and controllers. If they're used to their own controller, they can bring it.",
      },
    ],
  },
  contact: {
    title: "Contact us",
    lead: "Tell us who's coming and we'll suggest a time for a trial session. If the player is under 18, a parent or guardian should send this.",
    name: "Your name",
    nameError: "Enter your name so we know who we're talking to.",
    age: "Player's age",
    agePick: "Choose an age",
    ages: ["6 to 9", "10 to 13", "14 to 17", "18 or over"],
    message: "Message",
    messagePlaceholder: "Which kind of training, or anything you'd like to ask",
    optional: "optional",
    submit: "Send on WhatsApp",
    opened: "Press send in WhatsApp to reach us. If it didn't open,",
    openAgain: "open it here",
    privacy:
      "This opens WhatsApp with your message typed in. Nothing reaches us until you press send there. If the player has a health condition, please tell the coach directly instead of writing it here.",
    location: "Location",
    map: "Open in Maps",
    hours: "Opening hours",
    whatsapp: {
      greeting: "Hello M7 Academy, I'd like to book a trial session.",
      name: "Name",
      age: "Player's age",
      question: "Hello M7 Academy, I have a question.",
    },
  },
  footer: {
    store: "Visit M7 Store",
    rights: "All rights reserved.",
    disclaimer:
      "M7 Academy is not affiliated with, sponsored by or endorsed by Electronic Arts, Sony or Microsoft. EA SPORTS FC, PlayStation and Xbox are trademarks of their owners.",
    photos: "Photos are stock photos and don't show our players or staff.",
  },
  notFound: {
    title: "That one went out of play.",
    body: "The page you were looking for isn't here.",
    home: "Back to the home page",
  },
};
