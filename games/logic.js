
window.NEUROXIS_BANK = window.NEUROXIS_BANK || {};

window.NEUROXIS_BANK.logic = [
  {
    id: "L001",
    level: "Advanced",
    question: {
      hi: "श्रृंखला पूरी करो: 2, 6, 12, 20, 30, ?",
      en: "Complete the sequence: 2, 6, 12, 20, 30, ?"
    },
    options: ["36", "40", "42", "44"],
    answer: 2,
    explanation: {
      hi: "अंतर 4, 6, 8, 10 और अगला 12 है। उत्तर 42 है।",
      en: "The differences are 4, 6, 8, 10, then 12. The answer is 42."
    }
  },
  {
    id: "L002",
    level: "Advanced",
    question: {
      hi: "यदि सभी गुलाब फूल हैं और कुछ फूल लाल हैं, तो क्या सभी गुलाब लाल हैं?",
      en: "If all roses are flowers and some flowers are red, are all roses red?"
    },
    options: [
      "हाँ / Yes",
      "नहीं कहा जा सकता / Cannot be determined",
      "नहीं / No",
      "सभी सफेद हैं / All are white"
    ],
    answer: 1,
    explanation: {
      hi: "जानकारी से यह साबित नहीं होता कि सभी गुलाब लाल हैं।",
      en: "The given information does not prove that all roses are red."
    }
  },
  {
    id: "L003",
    level: "Expert",
    question: {
      hi: "यदि 5 मशीनें 5 मिनट में 5 वस्तुएँ बनाती हैं, तो 100 मशीनें 100 वस्तुएँ कितने मिनट में बनाएँगी?",
      en: "If 5 machines make 5 items in 5 minutes, how long will 100 machines take to make 100 items?"
    },
    options: ["5 मिनट / 5 minutes", "20 मिनट / 20 minutes", "100 मिनट / 100 minutes", "1 मिनट / 1 minute"],
    answer: 0,
    explanation: {
      hi: "हर मशीन 5 मिनट में 1 वस्तु बनाती है। 100 मशीनें 5 मिनट में 100 वस्तुएँ बनाएँगी।",
      en: "Each machine makes one item in 5 minutes. So 100 machines make 100 items in 5 minutes."
    }
  },
  {
    id: "L004",
    level: "Expert",
    question: {
      hi: "एक संख्या का दोगुना 18 है। उस संख्या का तीन गुना कितना होगा?",
      en: "Double a number is 18. What is triple that number?"
    },
    options: ["18", "24", "27", "36"],
    answer: 2,
    explanation: {
      hi: "संख्या 9 है और 9 × 3 = 27।",
      en: "The number is 9, and 9 × 3 = 27."
    }
  },
  {
    id: "L005",
    level: "Extreme",
    question: {
      hi: "श्रृंखला पूरी करो: 1, 1, 2, 3, 5, 8, ?",
      en: "Complete the sequence: 1, 1, 2, 3, 5, 8, ?"
    },
    options: ["11", "12", "13", "15"],
    answer: 2,
    explanation: {
      hi: "हर संख्या पिछली दो संख्याओं का योग है। 5 + 8 = 13।",
      en: "Each number is the sum of the previous two. 5 + 8 = 13."
    }
  }
];
