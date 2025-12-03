  const quizData = {
    java:  [
      { question: "Which cannot be used for variable name?", options: ["identifier & keyword", "identifier", "keyword", "none"], correctAnswer: "keyword" },
      { question: "Java file extension is?", options: [".js", ".class", ".txt", ".java"], correctAnswer: ".java" },
      { question: "Env var to set Java path?", options: ["MAVEN_Path", "JavaPATH", "JAVA", "JAVA_HOME"], correctAnswer: "JAVA_HOME" },
      { question: "Type of polymorphism in Java?", options: ["Multiple", "Compile time", "Multilevel", "Execution time"], correctAnswer: "Compile time" },
      { question: "Default value of boolean?", options: ["true", "false", "null", "0"], correctAnswer: "false" },
      { question: "Which is not OOP concept?", options: ["Inheritance", "Encapsulation", "Polymorphism", "Compilation"], correctAnswer: "Compilation" },
      { question: "Which is mutated collection?", options: ["HashMap", "String", "Integer", "Float"], correctAnswer: "HashMap" },
      { question: "Keyword for thread-safe?", options: ["sync", "synchronized", "static", "volatile"], correctAnswer: "synchronized" },
      { question: "Superclass of all classes?", options: ["Object", "String", "Class", "Super"], correctAnswer: "Object" },
      { question: "Which is runtime exception?", options: ["IOException", "SQLException", "NullPointerException", "InterruptedException"], correctAnswer: "NullPointerException" }
    ],
    c:[
      { question: "Short int meaning?", options: ["Basic type", "Qualifier", "Qualifier + type", "All of mentioned"], correctAnswer: "Qualifier + type" },
      { question: "Which declaration not supported?", options: ["String str;", "char *str;", "float str = 3e2;", "Both 'String str;' and"], correctAnswer: "String str;" },
      { question: "Keyword to prevent change?", options: ["immutable", "mutable", "const", "volatile"], correctAnswer: "const" },
      { question: "Accepted typecasting?", options: ["Widening", "Narrowing", "Both", "None"], correctAnswer: "Both" },
      { question: "Size of int (typical)", options: ["1 byte", "2 bytes", "4 bytes", "Depends"], correctAnswer: "Depends" },
      { question: "Which header for printf?", options: ["<io.h>", "<stdio.h>", "<stdlib.h>", "<string.h>"], correctAnswer: "<stdio.h>" },
      { question: "Result of 5/2 in int?", options: ["2", "2.5", "3", "2.0"], correctAnswer: "2" },
      { question: "Escape char for new line?", options: ["\\n", "\\t", "\\r", "\\e"], correctAnswer: "\\n" },
      { question: "Operator for address-of?", options: ["&", "*", "#", "%"], correctAnswer: "&" },
      { question: "Size of char?", options: ["1 bit", "1 byte", "2 bytes", "Depends"], correctAnswer: "1 byte" }
    ],
    python: [
      { question: "Python supports programming paradigms?", options: ["OOP", "Structured", "Functional", "All"], correctAnswer: "All" },
      { question: "Is Python case-sensitive?", options: ["no", "yes", "machine dependent", "none"], correctAnswer: "yes" },
      { question: "Defines a block of code?", options: ["Indentation", "Key", "Brackets", "All"], correctAnswer: "Indentation" },
      { question: "Single-line comment char?", options: ["//", "#", "!", "/*"], correctAnswer: "#" },
      { question: "Keyword to define function?", options: ["func", "def", "function", "define"], correctAnswer: "def" },
      { question: "Mutable built-in type?", options: ["tuple", "str", "list", "int"], correctAnswer: "list" },
      { question: "To check memory location uses?", options: ["get()", "id()", "loc()", "ref()"], correctAnswer: "id()" },
      { question: "Keyword for exception handling?", options: ["catch", "try", "except", "finally"], correctAnswer: "except" },
      { question: "Print without newline uses?", options: ["print(item, end=' ')", "print(item)", "print(item, nl='')", "print(item, sep='')"], correctAnswer: "print(item, end=' ')" },
      { question: "Comprehension syntax?", options: ["[x*x for x in range(5)]", "{x for x in y}", "(x for x in y)", "All"], correctAnswer: "All" }
    ],

    javascript: [
      { question: "Who developed JavaScript?", options: ["Mozilla", "Netscape", "Microsoft", "Oracle"], correctAnswer: "Netscape" },
      { question: "Function definition syntax?", options: ["function myFunc()", "def myFunc()", "function:myFunc()", "fun myFunc()"], correctAnswer: "function myFunc()" },
      { question: "Comment symbol?", options: ["//", "#", "/* */", "<!-- -->"], correctAnswer: "//" },
      { question: "Not a primitive type?", options: ["String", "Boolean", "Float", "Number"], correctAnswer: "Float" },
      { question: "To add element by id?", options: ["getElement()", "getElementById()", "query()", "selectById()"], correctAnswer: "getElementById()" },
      { question: "Async function keyword?", options: ["async", "await", "defer", "later"], correctAnswer: "async" },
      { question: "Strict equality operator?", options: ["=", "==", "===", "!==" ], correctAnswer: "===" },
      { question: "To convert string to int?", options: ["parseInt()", "int()", "toInt()", "Number.parseInt()"], correctAnswer: "parseInt()" },
      { question: "Add array element use?", options: ["push()", "pop()", "shift()", "slice()"], correctAnswer: "push()" },
      { question: "To create promise use?", options: ["new Promise()", "Promise()", "make Promise()", "create Promise()"], correctAnswer: "new Promise()" }
    ],

    cpp: [
      { question: "Include user header syntax?", options: ['#include "file.h"', '#include <file.h>', '#include [file.h]', '#include {file.h}'], correctAnswer: '#include "file.h"' },
      { question: "Concept for code reuse?", options: ["Inheritance", "Encapsulation", "Abstraction", "Polymorphism"], correctAnswer: "Inheritance" },
      { question: "Scope resolution operator?", options: ["::", ".", "->", "#"], correctAnswer: "::" },
      { question: "Default access in class?", options: ["public", "private", "protected", "none"], correctAnswer: "private" },
      { question: "Keyword for defining template?", options: ["template", "typename", "class", "generic"], correctAnswer: "template" },
      { question: "Which is reference?", options: ["int *p", "int &r", "int r", "int p"], correctAnswer: "int &r" },
      { question: "Operator to delete memory?", options: ["free", "delete", "remove", "erase"], correctAnswer: "delete" },
      { question: "To handle exceptions use?", options: ["try/catch", "begin/end", "except/handle", "throw/catch"], correctAnswer: "try/catch" },
      { question: "STL for dynamic array?", options: ["vector", "list", "deque", "map"], correctAnswer: "vector" },
      { question: "Namespace declaration keyword?", options: ["using", "namespace", "import", "include"], correctAnswer: "namespace" }
    ]
    };


  let selectedTopic = '', questions = [], currentIndex = 0, score = 0, timer;
  const topicSelection = document.getElementById('topic-selection');
  const quizSection = document.getElementById('quiz-section');
  const topicTitle = document.getElementById('topic-title');
  const questionDiv = document.getElementById('question');
  const optionsContainer = document.getElementById('options-container');
  const nextButton = document.getElementById('next-button');
  const restartButton = document.getElementById('restart-button');
  const resultDiv = document.getElementById('result');
  const timerDiv = document.getElementById('timer');

  function startQuiz(topic) {
    selectedTopic = topic;
    questions = quizData[topic];
    currentIndex = 0;
    score = 0;
    topicTitle.textContent = `Topic: ${topic.charAt(0).toUpperCase() + topic.slice(1)}`;
    topicSelection.style.display = 'none';
    quizSection.style.display = 'block';
    loadQuestion();
  }

  function loadQuestion() {
    clearInterval(timer);
    const current = questions[currentIndex];
    questionDiv.textContent = `${currentIndex + 1}. ${current.question}`;
    optionsContainer.innerHTML = '';
    resultDiv.textContent = '';
    nextButton.style.display = 'none';

    current.options.forEach(option => {
      const btn = document.createElement('button');
      btn.textContent = option;
      btn.onclick = () => checkAnswer(option);
      optionsContainer.appendChild(btn);
    });

    startTimer(10); // 10 seconds
  }

  function checkAnswer(selected) {
    clearInterval(timer);
    const current = questions[currentIndex];
    const buttons = optionsContainer.querySelectorAll('button');

    buttons.forEach(btn => {
      btn.disabled = true;
      if (btn.textContent === current.correctAnswer) {
        btn.style.backgroundColor = '#b2f2bb';
      } else if (btn.textContent === selected) {
        btn.style.backgroundColor = '#ffa8a8';
      }
    });

    if (selected === current.correctAnswer) score++;

    if (currentIndex < questions.length - 1) {
      nextButton.style.display = 'block';
    } else {
      setTimeout(showResult, 1000);
    }
  }

  function nextQuestion() {
    currentIndex++;
    loadQuestion();
  }

  function showResult() {
    questionDiv.style.display = 'none';
    optionsContainer.style.display = 'none';
    nextButton.style.display = 'none';
    restartButton.style.display = 'block';
    timerDiv.style.display = 'none';
    resultDiv.textContent = `You scored ${score} out of ${questions.length}! 🎉`;
  }

  function restartQuiz() {
    topicSelection.style.display = 'block';
    quizSection.style.display = 'none';
    questionDiv.style.display = 'block';
    optionsContainer.style.display = 'flex';
    timerDiv.style.display = 'block';
  }

  function startTimer(seconds) {
    let timeLeft = seconds;
    timerDiv.textContent = `Time left: ${timeLeft}s`;
    timer = setInterval(() => {
      timeLeft--;
      timerDiv.textContent = `Time left: ${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(timer);
        checkAnswer(null); // Time's up, show correct answer
      }
    }, 1000);
  }