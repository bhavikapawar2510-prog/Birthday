// ─────────────────────────────────────────────────────────────
// All the words and photo slots for the site live here.
// Photos now come from src/assets/photos/us-01.jpg .. us-10.jpg.
// Swap any of them out any time, or edit captions/text below.
// ─────────────────────────────────────────────────────────────

import us01 from "../assets/photos/us-01.jpg";
import us02 from "../assets/photos/us-02.jpg";
import us03 from "../assets/photos/us-03.jpg";
import us04 from "../assets/photos/us-04.jpg";
import us05 from "../assets/photos/us-05.jpg";
import us06 from "../assets/photos/us-06.jpg";
import us07 from "../assets/photos/us-07.jpg";
import us08 from "../assets/photos/us-08.jpg";
import us09 from "../assets/photos/us-09.jpg";
import us10 from "../assets/photos/us-10.jpg";

const photos = [us01, us02, us03, us04, us05, us06, us07, us08, us09, us10];

// A small rotating set of warm gradient pairs — only used as a fallback
// if an `image` slot is ever set back to null.
export const placeholderPalettes = [
  ["#F4C7C3", "#E39AA0"],
  ["#F6E3B4", "#E8916B"],
  ["#EFE2CE", "#C9A063"],
  ["#F0D9C6", "#D68C6C"],
  ["#F7E7DA", "#E39AA0"],
  ["#FBEAD1", "#C9A063"],
  ["#F5D8CF", "#B97A63"],
  ["#EADCF0", "#B98CC7"],
  ["#F4C7C3", "#C9A063"],
  ["#EFE2CE", "#E39AA0"],
];

export const timelineMemories = [
  {
    id: "t1",
    date: "the first hello",
    text: "Remember when we talked till 3 AM about nothing and everything?",
    image: photos[0],
  },
  {
    id: "t2",
    date: "somewhere in the middle",
    text: "The day I realized you were my safe place.",
    image: photos[1],
  },
  {
    id: "t3",
    date: "an ordinary tuesday",
    text: "Thank you for making ordinary days feel special.",
    image: photos[2],
  },
  {
    id: "t4",
    date: "a quiet evening",
    text: "You laughed at your own joke before you finished telling it. I fell a little more.",
    image: photos[3],
  },
  {
    id: "t5",
    date: "a hard week",
    text: "You didn't fix anything. You just stayed. That was enough.",
    image: photos[4],
  },
  {
    id: "t6",
    date: "today",
    text: "Every year I get to love you a little longer. I'll take that deal forever.",
    image: photos[5],
  },
];

export const polaroids = [
  { id: "p1", caption: "us, being ridiculous", rotate: -6, image: photos[0] },
  { id: "p2", caption: "that trip we almost cancelled", rotate: 4, image: photos[1] },
  { id: "p3", caption: "your favourite hoodie, stolen", rotate: -3, image: photos[2] },
  { id: "p4", caption: "the pancake disaster", rotate: 7, image: photos[3] },
  { id: "p5", caption: "3 AM diner run", rotate: -8, image: photos[4] },
  { id: "p6", caption: "you, mid-laugh", rotate: 2, image: photos[5] },
  { id: "p7", caption: "the rainy day we didn't mind", rotate: -2, image: photos[6] },
  { id: "p8", caption: "your terrible singing", rotate: 6, image: photos[7] },
  { id: "p9", caption: "a Tuesday that felt like a Sunday", rotate: -5, image: photos[8] },
  { id: "p10", caption: "just us, no reason", rotate: 3, image: photos[9] },
];

export const gardenPhotos = [
  { id: "g1", note: "This is the smile that started all of this.", image: photos[6] },
  { id: "g2", note: "You made this ordinary place feel like ours.", image: photos[7] },
  { id: "g3", note: "I keep this one close. You looked so at peace.", image: photos[8] },
  { id: "g4", note: "The day you stopped being 'a person I know'.", image: photos[9] },
];

export const letterLines = [
  "Deepesh cutu, Happy Birthday! ❤️ I love you sooooo muchhh. 🥹",
  "",
  "Main bahut khush hoon tere saath aur tujhse milkar. Maine Bhagwan ji ko bola tha, \"Please please please isse mujhe de do, main isse bahut achhe se rakhungi.\" Hehe... aur dekho, tum mil gaye. 🤭❤️",
  "Tumhare saath na sab kuch naya feel hota hai. Jaise ye sab pehle kabhi hua hi nahi. Har choti cheez mein maza aata hai, butterflies feel hote hain bahut.",
  "Haan, tu mujhe gussa bhi utna hi dilata hai, par mujhe pyaar usse bhi zyada aata hai tujh par. ❤️",
  "",
  "Tu genuinely bahut achha hai. Well-behaved, well-mannered, bahut chotu sa, cutu sa, pyara sa hai tu. Kaise kisi ko pyaar na aaye tujh par?",
  "Jab gussa bhi hoti hoon na tujhse, tujhe dekhkar lagta hai, \"Iss chotu se pyare se bacche par kya hi gussa karun?\" 🥹❤️",
  "",
  "Aur tujhe pata hai, ek baar tumne mujhe pucha tha ki meri itni saari liked reels par tumhara like kyun hota hai. Aur ye bhi bola tha ki, \"Tum kitni reels dekhti ho? Har dusri reel par tumhara like hota hai!\" 🤭",
  "Ab secret bataati hoon... woh sab main jaan-bujhkar karti thi. 😂❤️",
  "Maine socha tha ki tum itne logon ko follow karte ho, itne friends hain, toh meri reel tumhari feed mein aane mein toh time lagega hi. Toh main bas reels like karti jaati thi taaki unmein se koi na koi reel tumhari feed mein aa jaaye. Aur jab aaye, toh ek second ke liye hi sahi, tumhare mind mein mera thought aa jaaye. 🥹❤️",
  "Dekho na, kitni filmy thi main pehle se hi. 🤭❤️",
  "",
  "Ek core memory bataun? Jab hum stairs par baithte the date karne se pehle. Ek baar hum bas baat kar rahe the aur tu mujhe bahut pyaar se dekh raha tha... bas dekh hi raha tha. Hehehe. Mujhe itni butterflies aayi thi us waqt. Itna loved feel hua tha na mujhe. ❤️",
  "",
  "Ek aur baat jo main kabhi nahi bhoolungi... Mujhe humare long distance shuru hone se pehle ke woh last kuch din abhi bhi yaad hain. Main theek se so hi nahi pa rahi thi. Raat-raat bhar bas tujhe hi dekhti rehti thi, kyunki sach mein tujhse nazar hi nahi hat rahi thi. 🥹❤️",
  "Bahut rona aa raha tha mujhe. Dil mein bas yahi chal raha tha ki \"Abhi abhi toh Bhagwan ji se manga tha, abhi abhi toh mila tha... aur ab long distance bhi ho gaya.\" 😭❤️",
  "Par phir bhi, jitni khushi mujhe tumhe paakar hui thi, woh uss sadness se bahut zyada thi. ❤️",
  "",
  "Main bahut pyaar karti hoon tujhse aur hamesha tere saath rehna chahti hoon. Tere liye kuch bhi kar sakti hoon.",
  "Tujhe pata hai meri chhuttiyan aadhi toh ye sochne mein nikal jaati hain ki ab Deepesh ke liye kya karun, kya banaun, kaunsi reel bhejun. 🤭",
  "\"Deepesh ke saath baad mein ye karungi, Deepesh milega toh usse kiss karungi, hug karungi bahut zor se...\" Bas Deepesh-Deepesh hi karti rehti hoon. 😂❤️",
  "",
  "Aur ek baat pata hai? Pehle main sochti thi ki yahan jaungi, wahan jaungi, ye karungi, woh karungi... aur saare plans akele hi banati thi. Aur to be honest, itna bahar jaana mujhe pehle itna pasand bhi nahi tha.",
  "Par ab jab bhi kuch sochti hoon, toh ye sochti hoon ki hum kahan-kahan jayenge aur kya-kya explore karenge with the love of my life. 🥹❤️",
  "Hehehe, I'm very happy that I met you.",
  "",
  "Aur tujhe pata hai na woh gaane ki line, \"Khud se zyada liya tere naam naam naam ko...\" It's actually true. Main din mein bahuuut baar tumhara naam leti hoon.",
  "Jitne logon ko pata hai ki main date kar rahi hoon, sab tumhara naam jaante hain aur ye bhi jaante hain ki tum kitne achhe ho. Hehe. Tum ho hi itne pyare, bachaa. 🥹❤️",
  "",
  "Thank you for texting me on 21st October. ❤️",
  "",
  "Deepesh Yadav, I love you so muchhh. ✨❤️",
  "I love you so, so, so much and I am genuinely happy that you are a part of my life.",
  "This is a chotu sa website gift from my side. Hehe. 🎁❤️",
  "Hope it makes you happy, love. Love you forever. ❤️",
];
