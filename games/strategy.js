
window.NEUROXIS_BANK = window.NEUROXIS_BANK || {};

window.NEUROXIS_BANK.strategy = [
  {
    id: "S001",
    level: "Advanced",
    question: {
      hi: "तुम्हारे पास 3 काम हैं। एक जरूरी है, एक महत्वपूर्ण है और एक मनोरंजन का है। सबसे पहले किसे चुनना बेहतर होगा?",
      en: "You have three tasks: one urgent, one important, and one for entertainment. Which should you prioritize first?"
    },
    options: [
      "मनोरंजन / Entertainment",
      "जरूरी काम / Urgent task",
      "तीनों छोड़ना / Ignore all",
      "बिना सोचे चुनना / Choose randomly"
    ],
    answer: 1,
    explanation: {
      hi: "पहले जरूरी काम को पूरा करना व्यावहारिक निर्णय है।",
      en: "Prioritizing the urgent task is a practical decision."
    }
  },
  {
    id: "S002",
    level: "Expert",
    question: {
      hi: "एक योजना काम नहीं कर रही। सबसे अच्छा अगला कदम क्या है?",
      en: "A plan is not working. What is the best next step?"
    },
    options: [
      "उसी योजना को बार-बार दोहराना / Repeat it endlessly",
      "कारण समझकर योजना बदलना / Find the cause and adapt",
      "बिना जाँचे सब छोड़ देना / Quit without reviewing",
      "दूसरों को दोष देना / Blame others"
    ],
    answer: 1,
    explanation: {
      hi: "स्थिति का विश्लेषण करके योजना में सुधार करना बेहतर है।",
      en: "Analyze the situation and improve the plan."
    }
  },
  {
    id: "S003",
    level: "Extreme",
    question: {
      hi: "तुम्हारे पास सीमित समय है और दो समान रूप से महत्वपूर्ण काम हैं। सही निर्णय कैसे लोगे?",
      en: "You have limited time and two equally important tasks. How should you decide?"
    },
    options: [
      "एक को बिना सोचे चुनना / Pick randomly",
      "समय और आवश्यक संसाधनों की तुलना करना / Compare time and resources",
      "दोनों को अनदेखा करना / Ignore both",
      "केवल आसान काम करना / Do only the easier one"
    ],
    answer: 1,
    explanation: {
      hi: "समय और संसाधनों की तुलना करके निर्णय लेना तर्कसंगत है।",
      en: "Comparing time and resources supports a reasoned decision."
    }
  }
];
