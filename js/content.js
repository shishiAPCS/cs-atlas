'use strict';
// Crosswalk, assessment reference editions and local source notes.
const domains = [
 {
  "name": "Programming foundations",
  "q": "How are instructions expressed?",
  "cells": [
   "Variables, expressions, strings, decisions, loops, procedures (Big idea 3).",
   "Java expressions, objects, methods, conditional and iterative control flow (Units 1–2).",
   "Data types, input/output, sequence, selection, iteration, operators, functions/procedures (8).",
   "Structured programming, procedures/functions, parameter passing and pseudocode (11).",
   "Extends procedural programming in practical tasks. Additional programming approaches (20)."
  ]
 },
 {
  "name": "Algorithms",
  "q": "How do we solve a problem step by step?",
  "cells": [
   "Construct and compare algorithms, binary search, efficiency and limits of computability at conceptual level (Big idea 3).",
   "Develop algorithms for collections, including linear search. Trace binary search and predict intermediate results of selection, insertion and merge sorts. Students need to analyze these sorts, without writing them from scratch (Unit 4, 4.14–4.17).",
   "Decomposition, flowcharts, tracing. Linear search, bubble sort, counting, totals, min/max/mean (7).",
   "Computational abstraction, design notation, linear search and bubble sort (9, 10.2).",
   "Implement linear and binary search, insertion sort and bubble sort. Use Big O to compare time and space costs (19.1). Perform A* and Dijkstra searches without having to code them (18.1)."
  ]
 },
 {
  "name": "Collections and data structures",
  "q": "How is information organized?",
  "cells": [
   "Lists and abstraction (Big idea 3).",
   "Fixed-size arrays, resizable ArrayList, 2D arrays. Traversing and manipulating collections (Unit 4).",
   "One- and two-dimensional arrays (8.2).",
   "Use records (10.1) and arrays (10.2). For stacks, queues and linked lists (10.4), add, edit and delete data and describe array-based implementations. Pseudocode for these abstract data types is not required.",
   "Demonstrate implementations of stacks, queues, linked lists, dictionaries and binary trees. Write specified insertion, deletion and search algorithms. Explain and justify graphs without coding the graph structure (19.1)."
  ]
 },
 {
  "name": "Program organization and objects",
  "q": "How is code structured?",
  "cells": [
   "Abstraction with procedures, reusable libraries (Big idea 3).",
   "Use and create classes, constructors and methods. References, access and encapsulation (Unit 1, Unit 3). Basic inheritance concepts are included (1.12). Designing and implementing inheritance relationships is explicitly excluded.",
   "Procedures/functions and decomposition (7–8).",
   "Structured programming and modular design (11–12).",
   "Class design, inheritance, polymorphism, encapsulation. Declarative and low-level approaches also studied (20.1)."
  ]
 },
 {
  "name": "Recursion",
  "q": "Can a solution call itself?",
  "cells": [
   "No distinct recursion requirement identified.",
   "Trace recursive methods and determine their results, including recursive search/sort algorithms (4.16–4.17). Writing recursive code is explicitly outside the required course and exam scope.",
   "No distinct recursion requirement identified.",
   "No distinct recursion requirement identified.",
   "Write and trace recursive algorithms. Understand when recursion is beneficial and the use of stacks and unwinding (19.2)."
  ]
 },
 {
  "name": "File processing",
  "q": "How is data retained between runs?",
  "cells": [
   "Analyze data with programs. File input and output have no separate focus (Big idea 2).",
   "Reading text files in Java (4.6).",
   "Read/write text items or lines (8.3).",
   "Text-file pseudocode (10.3).",
   "Serial, sequential and random file organization and access. Hashing for file access. Exception handling (13.2, 20.2). Paper 4 does not supply binary files. In relevant Paper 4 questions, candidates must produce a hashing algorithm and use another data structure to simulate random-file access [C6]."
  ]
 },
 {
  "name": "Data representation and compression",
  "q": "How is information encoded?",
  "cells": [
   "Binary representation, lossy/lossless compression, data extraction (Big idea 2).",
   "Java primitive/reference types and data manipulation. No separate encoding/compression unit (Unit 1, Unit 4).",
   "Binary/denary/hex, text/image/sound representation, storage sizes, compression (1).",
   "Number systems, multimedia encoding and compression (1).",
   "Floating-point encoding, normalization, precision and user-defined types (13)."
  ]
 },
 {
  "name": "Hardware and architecture",
  "q": "What happens inside the machine?",
  "cells": [
   "Systems concepts at a high level. No dedicated CPU architecture unit (Big idea 4).",
   "No distinct requirement identified for this domain.",
   "CPU, instruction cycle, memory/storage, peripherals (3).",
   "CPU registers, instructions and architecture, assembly, bit operations (3–4).",
   "Processor organization, parallel processing and virtual machines (15.1)."
  ]
 },
 {
  "name": "Digital logic",
  "q": "How are decisions implemented electronically?",
  "cells": [
   "Boolean expressions in programs (Big idea 3). No circuit-design focus.",
   "Boolean expressions and control flow (Unit 2). No circuit-design focus.",
   "Gate symbols, truth tables, circuits, logic expressions (10).",
   "Gates and circuits (3.2).",
   "Boolean algebra and circuit simplification (15.2)."
  ]
 },
 {
  "name": "System software",
  "q": "How do programs run?",
  "cells": [
   "No distinct requirement identified for this domain.",
   "How Java is compiled and run (1.1). Operating systems and compiler theory have no dedicated unit.",
   "System and application software, OS functions, translators (4).",
   "OS services and language translators (5).",
   "Process states, scheduling, interrupts, virtual memory, paging and segmentation. Compiler stages, formal grammar (Backus–Naur form and syntax diagrams) and Reverse Polish Notation (16)."
  ]
 },
 {
  "name": "Networks and communication",
  "q": "How do machines exchange information?",
  "cells": [
   "Internet, fault tolerance, parallel/distributed computing (Big idea 4).",
   "No distinct requirement identified for this domain.",
   "Data transmission, packets, the internet and the web (2, 5).",
   "Network devices/topologies and internet communication (2).",
   "Communication protocols, circuit and packet switching (14)."
  ]
 },
 {
  "name": "Security, privacy and integrity",
  "q": "How do systems protect information?",
  "cells": [
   "Privacy, safe computing, encryption concepts (Big idea 5).",
   "Responsible use and ethical data handling. Network security has no dedicated unit (Units 3–4).",
   "Transmission checks, encryption, security threats and protections (2, 5).",
   "Security measures, privacy, validation/verification and integrity (6).",
   "Encryption methods, protocols and digital certificates (17)."
  ]
 },
 {
  "name": "Databases",
  "q": "How do we organize and retrieve structured information?",
  "cells": [
   "Students analyze data. Relational SQL has no dedicated unit (Big idea 2).",
   "Students process collections and data sets. SQL has no dedicated unit (Unit 4).",
   "Single-table database design, fields/records, primary keys, basic SQL queries (9).",
   "Relational models, entity–relationship diagrams, normalization to third normal form, database management systems and SQL for defining and manipulating data (8). Required SQL queries and data modifications involve at most two tables and include INNER JOIN for queries (8.3).",
   "No separate database extension. AS database content remains part of full A Level."
  ]
 },
 {
  "name": "Development, testing and debugging",
  "q": "How do we make a reliable solution?",
  "cells": [
   "Development process, identifying/correcting errors, project testing (Big idea 1, Big idea 3).",
   "Program design, code analysis and testing (Units 1–4).",
   "Development stages, test data, dry runs, validation/verification and correcting algorithms (7–8).",
   "Development lifecycle, design, testing and maintenance (12).",
   "Algorithm comparison and exception handling. Actual code execution and testing in P4 (19–20)."
  ]
 },
 {
  "name": "Responsible computing and emerging technologies",
  "q": "Who benefits and what are the risks?",
  "cells": [
   "The impact strand includes the digital divide, bias, ethics, safety and crowdsourcing (Big idea 5).",
   "Responsible computing practice, ethics of program design and data collection (3.2, 4.1).",
   "Automation, robotics, expert systems, machine learning. Cyber safety (5–6).",
   "Ethics, ownership and security/privacy (6–7).",
   "Carry out A* and Dijkstra graph searches. Coding these searches is outside the requirement. Study neural networks, machine learning (18) and further security concepts (17)."
  ]
 }
];
const apTopics = [
 [
  [
   "Creative Development",
   "10–13%",
   "Creating programs, collaboration, identifying errors"
  ],
  [
   "Data",
   "17–22%",
   "Digital representation, compression and finding meaning in data"
  ],
  [
   "Algorithms and Programming",
   "30–35%",
   "Instructions, abstraction, procedures and problem solving"
  ],
  [
   "Computer Systems and Networks",
   "11–15%",
   "Internet communication, redundancy and distributed computing"
  ],
  [
   "Impact of Computing",
   "21–26%",
   "Social consequences, access, bias, rights and safety"
  ]
 ],
 [
  [
   "Using Objects and Methods",
   "15–25%",
   "Java foundations, objects, method calls and expressions"
  ],
  [
   "Selection and Iteration",
   "25–35%",
   "Decisions, repetition and related algorithms"
  ],
  [
   "Class Creation",
   "10–18%",
   "Designing classes, constructors, methods and managing access"
  ],
  [
   "Data Collections",
   "30–40%",
   "Arrays, ArrayList, two-dimensional arrays, data and algorithms"
  ]
 ]
];
const sources = [
 [
  [
   "P1",
   "AP Computer Science Principles",
   "Five big ideas and multiple-choice ranges",
   "https://apcentral.collegeboard.org/courses/ap-computer-science-principles"
  ],
  [
   "P2",
   "AP Computer Science A",
   "Four units and multiple-choice ranges",
   "https://apcentral.collegeboard.org/courses/ap-computer-science-a"
  ],
  [
   "P3",
   "CSP · Course at a Glance",
   "Fall 2023 framework · topic map",
   "https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-at-a-glance.pdf"
  ],
  [
   "P4",
   "CSA · Course at a Glance",
   "Fall 2025 framework · pages 17–18",
   "https://apcentral.collegeboard.org/media/pdf/ap-computer-science-a-course-at-a-glance.pdf"
  ],
  [
   "P5",
   "CSP redesign preview",
   "2027–28 school year · separate from this atlas’s baseline",
   "https://apcentral.collegeboard.org/courses/ap-computer-science-principles/redesign"
  ],
  [
   "P6",
   "Course and exam changes",
   "Current and announced editions",
   "https://apcentral.collegeboard.org/courses/how-ap-develops-courses-and-exams/course-changes-overview"
  ],
  [
   "P7",
   "Choosing between CSP and CSA",
   "Independent courses and their respective emphases",
   "https://apcentral.collegeboard.org/courses/ap-computer-science-principles/course/faq/ap-csp-vs-ap-csa"
  ],
  [
   "P8",
   "CSA course and exam description",
   "Topics 1.12 and 4.14–4.17 · pages 45 and 118–122",
   "https://apcentral.collegeboard.org/media/pdf/ap-computer-science-a-course-and-exam-description.pdf"
  ],
  [
   "P9",
   "CSP exam",
   "Create submissions, written prompts and timing",
   "https://apcentral.collegeboard.org/courses/ap-computer-science-principles/exam"
  ],
  [
   "P10",
   "CSA exam",
   "Question types, section weights and timing",
   "https://apcentral.collegeboard.org/courses/ap-computer-science-a/exam"
  ],
  [
   "P11",
   "AP scores",
   "The 1–5 reporting scale",
   "https://apstudents.collegeboard.org/about-ap-scores"
  ]
 ],
 [
  [
   "C1",
   "IGCSE 0478 · 2026–28",
   "Version 6 · overview 8–10, content 11–31, assessment 32",
   "https://www.cambridgeinternational.org/Images/697167-2026-2028-syllabus.pdf"
  ],
  [
   "C2",
   "AS & A Level 9618 · 2027–29",
   "Version 3 · overview 9–13, content 14–38, including 8.3, 10.1, 10.2, 10.4, 18 and 19",
   "https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf"
  ],
  [
   "C3",
   "IGCSE 0478 · 2029–31",
   "Later edition · algorithms 24, 26, assessment 28, changes 54–55",
   "https://www.cambridgeinternational.org/Images/763431-2029-2031-syllabus.pdf"
  ],
  [
   "C4",
   "IGCSE 0478 · qualification page",
   "Syllabus editions and change summary",
   "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-computer-science-0478/"
  ],
  [
   "C5",
   "IGCSE 0265 · digital route",
   "Separate digital examination from 2029",
   "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-computer-science-0265/"
  ],
  [
   "C6",
   "Paper 4 · random file access",
   "Hashing algorithm and simulated random access using another data structure",
   "https://help.cambridgeinternational.org/hc/en-gb/articles/22579694713106-Are-candidates-expected-to-able-to-write-code-for-and-use-random-files-on-Paper-4-programming-practical"
  ]
 ],
 [
  [
   "T1",
   "Computer science course portal",
   "Course index and extra practice",
   "https://shishiapcs.github.io/"
  ],
  [
   "T2",
   "AP CSA course resources",
   "Expectations and learning materials",
   "https://shishiapcs.github.io/APCSA/"
  ],
  [
   "T3",
   "AP CSP course resources",
   "Teaching material only. Use College Board for examination dates.",
   "https://shishiapcs.github.io/APCSP/"
  ],
  [
   "T4",
   "Unit 4.11 · Bilingual study guide",
   "Source of the 3 × 4 example grid, indices and sample notation",
   "https://shishiapcs.github.io/csa-4-11-2d-array-creation-and-access/"
  ],
  [
   "T5",
   "Array Algorithms Visualizer",
   "Existing resource for tracing data movement",
   "https://shishiapcs.github.io/csa/array-algorithms-visualizer.html"
  ],
  [
   "T6",
   "String Scramble Visualizer",
   "Existing resource for comparing loops",
   "https://shishiapcs.github.io/csa/string-scramble-visualizer.html"
  ],
  [
   "T7",
   "Classroom routines",
   "Expectations for preparation and technology use",
   "https://shishiapcs.github.io/CSA-Class-Rules/"
  ],
  [
   "T8",
   "Pixel Roster Picker & Pixel Name Wheel",
   "Participation tools described by the teacher",
   "https://shishiapcs.github.io/cs-pixel-roster-picker/"
  ],
  [
   "T9",
   "AP CSA error-log guide",
   "Searchable notes, correction, revision and responsible AI use",
   "https://shishiapcs.github.io/ap-csa-yuque-error-log-guide/"
  ],
  [
   "T10",
   "Runestone Academy",
   "Platform for assignments and practice",
   "https://runestone.academy/"
  ],
  [
   "T11",
   "CSAwesome · Topic 4.11",
   "Paired textbook activities for two-dimensional arrays",
   "https://runestone.academy/ns/books/published/csawesome2/topic-4-11-2Darrays.html?mode=browsing"
  ],
  [
   "T12",
   "Yuque",
   "Platform information. Classroom use is teacher-reported.",
   "https://www.yuque.com/"
  ],
  [
   "E1",
   "AP CSA demonstration lesson plan",
   "8 December 2026 · planned timing, participation and scaffolds"
  ],
  [
   "E2",
   "Flashcard design notes and individual sets",
   "September 2026 design notes. Card images excerpted from the teacher’s Unit 4.11 CS Concepts and Academic English print sets (C02, C05, E04, E08)."
  ],
  [
   "E3",
   "Annual teaching reflection · 2024–25",
   "Teacher’s account of a planned 25-session review and pacing adjustments"
  ]
 ]
];
