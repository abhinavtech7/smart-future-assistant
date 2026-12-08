
"use strict";

/* =====================================================
   SMART FUTURE ASSISTANT
   NCERT NOTES DATABASE | CLASS 1–12
===================================================== */

/* 1. NOTES DATABASE */

const SMART_FUTURE_NOTES = {
  "1": {
    "Mathematics": {
      "Numbers": {
        english: "Numbers are used for counting objects. Examples are 1, 2, 3, 4 and 5.",
        hindi: "संख्याओं का प्रयोग वस्तुओं को गिनने के लिए किया जाता है। जैसे 1, 2, 3, 4 और 5।",
        questions: [
          { q: "What comes after 9?", options: ["8", "10", "11", "7"], answer: 1, explanation: "10 comes after 9." },
          { q: "What is 2 + 3?", options: ["4", "5", "6", "7"], answer: 1, explanation: "2 + 3 = 5." }
        ]
      }
    },
    "English": {
      "Alphabet": {
        english: "The English alphabet has 26 letters. A, E, I, O and U are vowels.",
        hindi: "अंग्रेजी वर्णमाला में 26 अक्षर होते हैं। A, E, I, O और U स्वर हैं।",
        questions: [
          { q: "How many letters are in the English alphabet?", options: ["24", "25", "26", "27"], answer: 2, explanation: "There are 26 letters." }
        ]
      }
    }
  },

  "2": {
    "Mathematics": {
      "Addition": {
        english: "Addition means combining numbers to find their total.",
        hindi: "संख्याओं को मिलाकर उनका कुल निकालना जोड़ कहलाता है।",
        questions: [
          { q: "25 + 15 = ?", options: ["30", "35", "40", "45"], answer: 2, explanation: "25 + 15 = 40." }
        ]
      }
    },
    "English": {
      "Nouns": {
        english: "A noun is the name of a person, place, animal or thing.",
        hindi: "संज्ञा किसी व्यक्ति, स्थान, पशु या वस्तु के नाम को कहते हैं।",
        questions: [
          { q: "Which one is a noun?", options: ["Run", "Beautiful", "School", "Quickly"], answer: 2, explanation: "School is the name of a place." }
        ]
      }
    }
  },

  "3": {
    "Mathematics": {
      "Multiplication": {
        english: "Multiplication is repeated addition. For example, 4 × 3 = 12.",
        hindi: "गुणा बार-बार जोड़ने की प्रक्रिया है। उदाहरण: 4 × 3 = 12।",
        questions: [
          { q: "7 × 6 = ?", options: ["36", "40", "42", "48"], answer: 2, explanation: "7 × 6 = 42." }
        ]
      }
    },
    "English": {
      "Pronouns": {
        english: "A pronoun is used in place of a noun. Examples include he, she, it and they.",
        hindi: "संज्ञा के स्थान पर प्रयोग होने वाले शब्द सर्वनाम कहलाते हैं।",
        questions: [
          { q: "Which is a pronoun?", options: ["Ravi", "Book", "She", "Delhi"], answer: 2, explanation: "She is a pronoun." }
        ]
      }
    }
  },

  "4": {
    "Mathematics": {
      "Fractions": {
        english: "A fraction represents a part of a whole. It has a numerator and a denominator.",
        hindi: "भिन्न किसी पूर्ण वस्तु के भाग को दर्शाती है। इसमें अंश और हर होते हैं।",
        questions: [
          { q: "In 3/5, what is the numerator?", options: ["3", "5", "8", "2"], answer: 0, explanation: "3 is the numerator." }
        ]
      }
    },
    "Science": {
      "Plants": {
        english: "Plants make food through photosynthesis. Roots absorb water and minerals.",
        hindi: "पौधे प्रकाश संश्लेषण द्वारा भोजन बनाते हैं। जड़ें पानी और खनिज अवशोषित करती हैं।",
        questions: [
          { q: "Which part absorbs water?", options: ["Flower", "Leaf", "Root", "Fruit"], answer: 2, explanation: "Roots absorb water." }
        ]
      }
    }
  },

  "5": {
    "Mathematics": {
      "Decimals": {
        english: "Decimals are another way of writing fractions. A decimal point separates whole and fractional parts.",
        hindi: "दशमलव भिन्नों को लिखने का एक तरीका है। दशमलव बिंदु पूर्ण और भिन्न भागों को अलग करता है।",
        questions: [
          { q: "0.5 is equal to:", options: ["1/2", "1/3", "1/4", "1/5"], answer: 0, explanation: "0.5 = 1/2." }
        ]
      }
    },
    "Science": {
      "Human Body": {
        english: "The heart pumps blood throughout the body. The lungs help us breathe.",
        hindi: "हृदय पूरे शरीर में रक्त पंप करता है। फेफड़े साँस लेने में सहायता करते हैं।",
        questions: [
          { q: "Which organ pumps blood?", options: ["Lungs", "Heart", "Brain", "Stomach"], answer: 1, explanation: "The heart pumps blood." }
        ]
      }
    }
  },

  "6": {
    "Mathematics": {
      "Knowing Our Numbers": {
        english: "Numbers are used for counting, comparing and measuring. The place value of a digit depends on its position.",
        hindi: "संख्याओं का उपयोग गिनने, तुलना करने और मापने में होता है। किसी अंक का स्थानीय मान उसकी स्थिति पर निर्भर करता है।",
        questions: [
          { q: "What is the place value of 5 in 35,241?", options: ["5", "50", "500", "5000"], answer: 2, explanation: "5 is in the hundreds place." }
        ]
      },
      "Integers": {
        english: "Integers include positive numbers, negative numbers and zero.",
        hindi: "पूर्णांकों में धनात्मक संख्याएँ, ऋणात्मक संख्याएँ और शून्य शामिल हैं।",
        questions: [
          { q: "Which is an integer?", options: ["1/2", "-7", "2.5", "√3"], answer: 1, explanation: "-7 is an integer." }
        ]
      }
    },
    "Science": {
      "Materials Around Us": {
        english: "Objects are made from materials such as wood, metal, plastic and glass. Materials have different properties.",
        hindi: "वस्तुएँ लकड़ी, धातु, प्लास्टिक और काँच जैसी सामग्रियों से बनती हैं।",
        questions: [
          { q: "Which material is generally transparent?", options: ["Wood", "Glass", "Stone", "Iron"], answer: 1, explanation: "Clear glass allows light to pass through." }
        ]
      }
    }
  },

  "7": {
    "Mathematics": {
      "Integers": {
        english: "Integers include positive numbers, negative numbers and zero. They can be represented on a number line.",
        hindi: "पूर्णांकों में धनात्मक संख्याएँ, ऋणात्मक संख्याएँ और शून्य शामिल हैं। इन्हें संख्या रेखा पर दिखाया जा सकता है।",
        questions: [
          { q: "(-5) + 8 = ?", options: ["-13", "-3", "3", "13"], answer: 2, explanation: "(-5) + 8 = 3." }
        ]
      }
    },
    "Science": {
      "Nutrition in Plants": {
        english: "Green plants prepare their food by photosynthesis. Chlorophyll helps absorb sunlight.",
        hindi: "हरे पौधे प्रकाश संश्लेषण द्वारा भोजन बनाते हैं। क्लोरोफिल सूर्य का प्रकाश अवशोषित करने में सहायता करता है।",
        questions: [
          { q: "Which pigment helps in photosynthesis?", options: ["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"], answer: 1, explanation: "Chlorophyll absorbs light energy." }
        ]
      }
    }
  },

  "8": {
    "Mathematics": {
      "Rational Numbers": {
        english: "A rational number can be expressed as p/q, where p and q are integers and q is not zero.",
        hindi: "परिमेय संख्या को p/q के रूप में लिखा जा सकता है, जहाँ p और q पूर्णांक हैं तथा q शून्य नहीं है।",
        questions: [
          { q: "Which is a rational number?", options: ["√2", "π", "3/7", "√5"], answer: 2, explanation: "3/7 is rational." }
        ]
      }
    },
    "Science": {
      "Force and Pressure": {
        english: "Force is a push or pull. Pressure is force acting per unit area.",
        hindi: "बल किसी वस्तु पर लगाया गया धक्का या खिंचाव है। दाब प्रति इकाई क्षेत्रफल पर लगने वाला बल है।",
        questions: [
          { q: "Pressure is equal to:", options: ["Force × Area", "Force / Area", "Mass × Speed", "Distance / Time"], answer: 1, explanation: "Pressure = Force / Area." }
        ]
      }
    }
  },

  "9": {
    "Mathematics": {
      "Number Systems": {
        english: "Real numbers include rational and irrational numbers. Rational numbers can be expressed as p/q, where q is not zero.",
        hindi: "वास्तविक संख्याओं में परिमेय और अपरिमेय संख्याएँ शामिल हैं। परिमेय संख्याओं को p/q के रूप में लिखा जा सकता है, जहाँ q शून्य नहीं है।",
        questions: [
          { q: "Which number is irrational?", options: ["2/3", "0.5", "√2", "-4"], answer: 2, explanation: "√2 is irrational." }
        ]
      },
      "Polynomials": {
        english: "A polynomial is an algebraic expression with variables and non-negative integer powers. Example: x² + 3x + 2.",
        hindi: "बहुपद एक बीजीय व्यंजक है जिसमें चर और उनकी घातें ऋणेतर पूर्णांक होती हैं।",
        questions: [
          { q: "Degree of 4x² + 3x + 7 is:", options: ["1", "2", "3", "4"], answer: 1, explanation: "The highest power of x is 2." }
        ]
      },
      "Coordinate Geometry": {
        english: "The Cartesian plane has two perpendicular axes: the x-axis and y-axis. Their intersection is the origin (0,0).",
        hindi: "कार्तीय तल में दो परस्पर लंबवत अक्ष होते हैं: x-अक्ष और y-अक्ष। इनका प्रतिच्छेद मूलबिंदु कहलाता है।",
        questions: [
          { q: "Coordinates of origin are:", options: ["(1,1)", "(0,1)", "(1,0)", "(0,0)"], answer: 3, explanation: "The origin is (0,0)." }
        ]
      }
    },
    "Science": {
      "Matter in Our Surroundings": {
        english: "Matter is anything that has mass and occupies space. It commonly exists as solid, liquid and gas.",
        hindi: "द्रव्य वह है जिसका द्रव्यमान होता है और जो स्थान घेरता है। यह सामान्यतः ठोस, द्रव और गैस अवस्थाओं में पाया जाता है।",
        questions: [
          { q: "Which state has a fixed shape and volume?", options: ["Solid", "Liquid", "Gas", "Vapour"], answer: 0, explanation: "Solids generally have a fixed shape and volume." }
        ]
      },
      "Motion": {
        english: "An object is in motion if its position changes with time relative to a reference point. Speed is distance travelled per unit time.",
        hindi: "यदि किसी वस्तु की स्थिति संदर्भ बिंदु के सापेक्ष समय के साथ बदलती है, तो वह गति में है। चाल प्रति इकाई समय में तय दूरी है।",
        questions: [
          { q: "The SI unit of speed is:", options: ["m", "s", "m/s", "km"], answer: 2, explanation: "The SI unit is metre per second." }
        ]
      }
    }
  },

  "10": {
    "Mathematics": {
      "Real Numbers": {
        english: "Real numbers include rational and irrational numbers. Every composite number can be expressed as a product of primes.",
        hindi: "वास्तविक संख्याओं में परिमेय और अपरिमेय संख्याएँ आती हैं। प्रत्येक भाज्य संख्या को अभाज्य संख्याओं के गुणनफल के रूप में लिखा जा सकता है।",
        questions: [
          { q: "HCF of 12 and 18 is:", options: ["2", "3", "6", "9"], answer: 2, explanation: "The HCF is 6." }
        ]
      },
      "Quadratic Equations": {
        english: "A quadratic equation is written as ax² + bx + c = 0, where a is not zero.",
        hindi: "द्विघात समीकरण ax² + bx + c = 0 के रूप में होता है, जहाँ a शून्य नहीं है।",
        questions: [
          { q: "Roots of x² - 5x + 6 = 0 are:", options: ["1, 6", "2, 3", "-2, -3", "1, 5"], answer: 1, explanation: "(x - 2)(x - 3) = 0." }
        ]
      }
    },
    "Science": {
      "Chemical Reactions and Equations": {
        english: "A chemical reaction changes substances into new substances. A balanced chemical equation follows the law of conservation of mass.",
        hindi: "रासायनिक अभिक्रिया में पदार्थ बदलकर नए पदार्थ बनाते हैं। संतुलित रासायनिक समीकरण द्रव्यमान संरक्षण के नियम का पालन करता है।",
        questions: [
          { q: "A balanced chemical equation follows conservation of:", options: ["Energy only", "Mass", "Volume only", "Speed"], answer: 1, explanation: "Mass is conserved." }
        ]
      }
    }
  },

  "11": {
    "Mathematics": {
      "Sets": {
        english: "A set is a well-defined collection of distinct objects. The objects are called elements.",
        hindi: "समुच्चय स्पष्ट रूप से परिभाषित अलग-अलग वस्तुओं का संग्रह होता है।",
        questions: [
          { q: "A set is a collection of:", options: ["Unclear objects", "Well-defined objects", "Only numbers", "Repeated objects"], answer: 1, explanation: "A set is well-defined." }
        ]
      }
    },
    "Physics": {
      "Units and Measurements": {
        english: "Physical quantities are expressed using numerical values and units. The SI system provides standard units.",
        hindi: "भौतिक राशियों को संख्यात्मक मान और मात्रक के साथ व्यक्त किया जाता है।",
        questions: [
          { q: "SI unit of length is:", options: ["Kilogram", "Second", "Metre", "Kelvin"], answer: 2, explanation: "Metre is the SI unit of length." }
        ]
      }
    }
  },

  "12": {
    "Mathematics": {
      "Matrices": {
        english: "A matrix is a rectangular arrangement of numbers in rows and columns. Its order is rows × columns.",
        hindi: "आव्यूह संख्याओं की पंक्तियों और स्तंभों में आयताकार व्यवस्था है। इसकी कोटि पंक्तियों × स्तंभों के बराबर होती है।",
        questions: [
          { q: "A matrix with 2 rows and 3 columns has order:", options: ["2 × 2", "3 × 3", "2 × 3", "3 × 2"], answer: 2, explanation: "Order = rows × columns." }
        ]
      }
    },
    "Physics": {
      "Electric Charges and Fields": {
        english: "Electric charge is a property of matter. Like charges repel and unlike charges attract.",
        hindi: "विद्युत आवेश पदार्थ का एक गुण है। समान आवेश प्रतिकर्षित और असमान आवेश आकर्षित करते हैं।",
        questions: [
          { q: "Like electric charges:", options: ["Attract", "Repel", "Disappear", "Become neutral"], answer: 1, explanation: "Like charges repel." }
        ]
      }
    }
  }
};


/* 2. DATABASE FUNCTIONS */

function getSmartClasses() {
  return Object.keys(SMART_FUTURE_NOTES);
}

function getSmartSubjects(classNo) {
  return Object.keys(SMART_FUTURE_NOTES[classNo] || {});
}

function getSmartChapters(classNo, subject) {
  return Object.keys(SMART_FUTURE_NOTES[classNo]?.[subject] || {});
}

function getSmartNotes(classNo, subject, chapter) {
  return SMART_FUTURE_NOTES[classNo]?.[subject]?.[chapter] || null;
}


/* 3. SAFE TEXT DISPLAY */

function smartEscape(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}


/* 4. DISPLAY NOTES */

function showSmartNotes(classNo, subject, chapter, language = "both") {
  const container = document.getElementById("notesContainer");
  if (!container) return;

  const note = getSmartNotes(classNo, subject, chapter);

  if (!note) {
    container.textContent = "Notes are not available yet.";
    return;
  }

  let html = '<div class="notes-card">';

  if (language === "both" || language === "english") {
    html += `<h2>English Notes</h2><p>${smartEscape(note.english)}</p>`;
  }

  if (language === "both" || language === "hindi") {
    html += `<h2>हिंदी नोट्स</h2><p>${smartEscape(note.hindi)}</p>`;
  }

  html += `
    <button type="button" onclick="startSmartPractice()">Start Practice</button>
    <div id="practiceContainer"></div>
  </div>`;

  container.innerHTML = html;
}


/* 5. PRACTICE TEST */

let smartQuestions = [];
let smartQuestionIndex = 0;
let smartScore = 0;
let smartAnswered = false;

function startSmartPractice() {
  const classNo = document.getElementById("classSelect")?.value;
  const subject = document.getElementById("subjectSelect")?.value;
  const chapter = document.getElementById("chapterSelect")?.value;

  const note = getSmartNotes(classNo, subject, chapter);

  if (!note || !Array.isArray(note.questions) || note.questions.length === 0) {
    alert("Practice questions are not available yet.");
    return;
  }

  smartQuestions = [...note.questions];
  smartQuestionIndex = 0;
  smartScore = 0;
  smartAnswered = false;

  renderSmartQuestion();
}

function renderSmartQuestion() {
  const box = document.getElementById("practiceContainer");
  if (!box) return;

  if (smartQuestionIndex >= smartQuestions.length) {
    box.innerHTML = `
      <div class="practice-result">
        <h2>Test Completed!</h2>
        <h3>Score: ${smartScore}/${smartQuestions.length}</h3>
        <button type="button" onclick="startSmartPractice()">Retry Test</button>
      </div>`;
    return;
  }

  smartAnswered = false;
  const question = smartQuestions[smartQuestionIndex];

  let html = `
    <div class="practice-question">
      <p>Question ${smartQuestionIndex + 1} of ${smartQuestions.length}</p>
      <h3>${smartEscape(question.q)}</h3>`;

  question.options.forEach((option, index) => {
    html += `
      <label class="practice-option">
        <input type="radio" name="smartAnswer" value="${index}">
        ${smartEscape(option)}
      </label>`;
  });

  html += `
      <button type="button" onclick="checkSmartAnswer()">Check Answer</button>
      <div id="smartFeedback"></div>
    </div>`;

  box.innerHTML = html;
}

function checkSmartAnswer() {
  if (smartAnswered) return;

  const selected = document.querySelector('input[name="smartAnswer"]:checked');
  const feedback = document.getElementById("smartFeedback");

  if (!feedback) return;

  if (!selected) {
    feedback.textContent = "Please select an answer first.";
    return;
  }

  smartAnswered = true;

  const question = smartQuestions[smartQuestionIndex];
  const correct = Number(selected.value) === question.answer;

  if (correct) smartScore++;

  feedback.innerHTML = `
    <p>${correct ? "Correct Answer!" : "Incorrect Answer!"}</p>
    <p><b>Correct Answer:</b> ${smartEscape(question.options[question.answer])}</p>
    <p><b>Explanation:</b> ${smartEscape(question.explanation || "")}</p>
    <button type="button" onclick="nextSmartQuestion()">Next Question</button>`;
}

function nextSmartQuestion() {
  if (!smartAnswered) return;
  smartQuestionIndex++;
  renderSmartQuestion();
}


/* 6. CLASS AND SUBJECT DROPDOWNS */

function initSmartPortal() {
  const classSelect = document.getElementById("classSelect");
  const subjectSelect = document.getElementById("subjectSelect");
  const chapterSelect = document.getElementById("chapterSelect");
  const languageSelect = document.getElementById("languageSelect");
  const notesContainer = document.getElementById("notesContainer");

  if (!classSelect || !subjectSelect || !chapterSelect) {
    console.warn("SMART FUTURE ASSISTANT: Required dropdowns were not found.");
    return;
  }

  classSelect.innerHTML = '<option value="">Choose Class</option>';

  getSmartClasses().forEach(classNo => {
    const option = document.createElement("option");
    option.value = classNo;
    option.textContent = `Class ${classNo}`;
    classSelect.appendChild(option);
  });

  subjectSelect.innerHTML = '<option value="">Choose Subject</option>';
  chapterSelect.innerHTML = '<option value="">Choose Chapter</option>';

  classSelect.addEventListener("change", function() {
    subjectSelect.innerHTML = '<option value="">Choose Subject</option>';
    chapterSelect.innerHTML = '<option value="">Choose Chapter</option>';

    getSmartSubjects(this.value).forEach(subject => {
      const option = document.createElement("option");
      option.value = subject;
      option.textContent = subject;
      subjectSelect.appendChild(option);
    });

    if (notesContainer) notesContainer.innerHTML = "";
  });

  subjectSelect.addEventListener("change", function() {
    chapterSelect.innerHTML = '<option value="">Choose Chapter</option>';

    getSmartChapters(classSelect.value, this.value).forEach(chapter => {
      const option = document.createElement("option");
      option.value = chapter;
      option.textContent = chapter;
      chapterSelect.appendChild(option);
    });

    if (notesContainer) notesContainer.innerHTML = "";
  });

  chapterSelect.addEventListener("change", function() {
    showSmartNotes(
      classSelect.value,
      subjectSelect.value,
      this.value,
      languageSelect?.value || "both"
    );
  });

  languageSelect?.addEventListener("change", function() {
    if (chapterSelect.value) {
      showSmartNotes(
        classSelect.value,
        subjectSelect.value,
        chapterSelect.value,
        this.value
      );
    }
  });
}


/* 7. PRACTICE QUESTION FILTER */

function filterSmartPractice(type = "All") {
  const classNo = document.getElementById("classSelect")?.value;
  const subject = document.getElementById("subjectSelect")?.value;
  const chapter = document.getElementById("chapterSelect")?.value;
  const output = document.getElementById("allPracticeQuestions");

  if (!output) return;

  if (!classNo || !subject || !chapter) {
    output.textContent = "Please select Class, Subject and Chapter first.";
    return;
  }

  const note = getSmartNotes(classNo, subject, chapter);

  if (!note || !note.questions?.length) {
    output.textContent = "Questions coming soon!";
    return;
  }

  let questions = note.questions;

  if (type !== "All") {
    questions = questions.filter(question => question.type === type);
  }

  if (!questions.length) {
    output.textContent = "No questions found in this category.";
    return;
  }

  output.innerHTML = questions.map((question, index) => `
    <div class="practice-question-card">
      <h3>Question ${index + 1}</h3>
      <p>${smartEscape(question.q)}</p>

      ${question.options.map((option, optionIndex) => `
        <label class="practice-option">
          <input type="radio" name="smartFilterQuestion${index}" value="${optionIndex}">
          ${smartEscape(option)}
        </label>`).join("")}

      <button type="button" onclick="showSmartPracticeAnswer(${index})">Show Answer</button>
      <div id="smartFilterAnswer${index}"></div>
    </div>`).join("");
}

function showSmartPracticeAnswer(index) {
  const classNo = document.getElementById("classSelect")?.value;
  const subject = document.getElementById("subjectSelect")?.value;
  const chapter = document.getElementById("chapterSelect")?.value;

  const note = getSmartNotes(classNo, subject, chapter);
  if (!note || !note.questions || !note.questions[index]) return;

  const question = note.questions[index];
  const selected = document.querySelector(
    `input[name="smartFilterQuestion${index}"]:checked`
  );

  const answerBox = document.getElementById("smartFilterAnswer" + index);
  if (!answerBox) return;

  if (!selected) {
    answerBox.textContent = "Please select an option first.";
    return;
  }

  const correct = Number(selected.value) === question.answer;

  answerBox.innerHTML = `
    <p>${correct ? "Correct!" : "Incorrect!"}</p>
    <p><b>Correct Answer:</b> ${smartEscape(question.options[question.answer])}</p>
    <p><b>Explanation:</b> ${smartEscape(question.explanation || "")}</p>`;
}


/* 8. START PORTAL */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSmartPortal);
} else {
  initSmartPortal();
}
