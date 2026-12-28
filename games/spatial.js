
window.NEUROXIS_BANK = window.NEUROXIS_BANK || {};

window.NEUROXIS_BANK.spatial = [
  {
    id: "SP001",
    level: "Advanced",
    question: {
      hi: "एक वर्ग को 90° घुमाने पर उसका आकार क्या होगा?",
      en: "What happens to a square's shape when it is rotated by 90 degrees?"
    },
    options: [
      "त्रिभुज / Triangle",
      "वर्ग ही रहेगा / It remains a square",
      "वृत्त / Circle",
      "आयत नहीं रहेगा / It stops being a rectangle"
    ],
    answer: 1,
    explanation: {
      hi: "घुमाने से वर्ग का आकार नहीं बदलता।",
      en: "Rotation does not change the square's shape."
    }
  },
  {
    id: "SP002",
    level: "Expert",
    question: {
      hi: "तुम उत्तर की ओर देख रहे हो। बाईं ओर 90° मुड़ने पर किस दिशा में देखोगे?",
      en: "You face North. After turning 90 degrees left, which direction will you face?"
    },
    options: [
      "पूर्व / East",
      "पश्चिम / West",
      "दक्षिण / South",
      "उत्तर / North"
    ],
    answer: 1,
    explanation: {
      hi: "उत्तर से बाईं ओर मुड़ने पर पश्चिम दिशा आती है।",
      en: "Turning left from North leads to West."
    }
  },
  {
    id: "SP003",
    level: "Extreme",
    question: {
      hi: "एक घन की कुल कितनी सतहें होती हैं?",
      en: "How many faces does a cube have?"
    },
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation: {
      hi: "घन की 6 वर्गाकार सतहें होती हैं।",
      en: "A cube has 6 square faces."
    }
  }
];
