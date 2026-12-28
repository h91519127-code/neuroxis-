
window.NEUROXIS_BANK = window.NEUROXIS_BANK || {};

window.NEUROXIS_BANK.detective = [
  {
    id: "D001",
    level: "Advanced",
    question: {
      hi: "तीन डिब्बों पर सेब, आम और मिश्रित फल के लेबल लगे हैं। सभी लेबल गलत हैं। सही पहचान शुरू करने के लिए किस डिब्बे से फल निकालना चाहिए?",
      en: "Three boxes are labeled Apples, Mangoes and Mixed. Every label is wrong. Which box should you pick from first?"
    },
    options: [
      "सेब / Apples",
      "आम / Mangoes",
      "मिश्रित / Mixed",
      "कोई भी नहीं / None"
    ],
    answer: 2,
    explanation: {
      hi: "मिश्रित लेबल वाला डिब्बा वास्तव में मिश्रित नहीं हो सकता। उससे एक फल निकालकर पहचान शुरू की जा सकती है।",
      en: "The box labeled Mixed cannot actually be mixed. One fruit reveals its true type."
    }
  },
  {
    id: "D002",
    level: "Expert",
    question: {
      hi: "अमन कहता है: 'रवि ने किताब ली।' रवि कहता है: 'मैंने किताब नहीं ली।' केवल इन बयानों से क्या साबित होता है?",
      en: "Aman says, 'Ravi took the book.' Ravi says, 'I did not take it.' What is proven by these statements alone?"
    },
    options: [
      "अमन सही है / Aman is right",
      "रवि सही है / Ravi is right",
      "दोनों झूठ बोल रहे हैं / Both are lying",
      "सच्चाई तय नहीं हो सकती / Truth cannot be determined"
    ],
    answer: 3,
    explanation: {
      hi: "सिर्फ दो विरोधी बयानों से सच्चाई साबित नहीं होती।",
      en: "Two conflicting statements alone cannot establish the truth."
    }
  },
  {
    id: "D003",
    level: "Extreme",
    question: {
      hi: "एक कमरे में घड़ी 3 बजे दिखा रही है, लेकिन वह 20 मिनट पीछे चल रही है। सही समय क्या है?",
      en: "A clock shows 3:00 but is 20 minutes slow. What is the actual time?"
    },
    options: ["2:40", "3:00", "3:20", "3:40"],
    answer: 2,
    explanation: {
      hi: "घड़ी 20 मिनट पीछे है, इसलिए सही समय 3:20 है।",
      en: "The clock is 20 minutes slow, so the actual time is 3:20."
    }
  }
];
