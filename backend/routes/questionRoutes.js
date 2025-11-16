 import express from "express";
const router = express.Router();

const questions = [
  // ==== DBMS Questions ====
  {
    id: 1,
    subject: "DBMS",
    question: "What does SQL stand for?",
    options: ["Structured Query Language", "Strong Question List", "Simple Query Link", "Statement Question Logic"],
    correctAnswer: "Structured Query Language"
  },
  {
    id: 2,
    subject: "DBMS",
    question: "Which of the following is a DDL command?",
    options: ["INSERT", "UPDATE", "CREATE", "DELETE"],
    correctAnswer: "CREATE"
  },

  // ==== Java Questions ====
  {
    id: 3,
    subject: "Java",
    question: "Which of these is not a Java feature?",
    options: ["Object-oriented", "Portable", "Use of pointers", "Robust"],
    correctAnswer: "Use of pointers"
  },
  {
    id: 4,
    subject: "Java",
    question: "Which keyword is used to inherit a class in Java?",
    options: ["this", "super", "extends", "implements"],
    correctAnswer: "extends"
  },

  // ==== OS Questions ====
  {
    id: 5,
    subject: "OS",
    question: "Which of the following is not an operating system?",
    options: ["Windows", "Linux", "Oracle", "DOS"],
    correctAnswer: "Oracle"
  },
  {
    id: 6,
    subject: "OS",
    question: "Which scheduling algorithm is preemptive?",
    options: ["FCFS", "SJF", "RR", "Priority (non-preemptive)"],
    correctAnswer: "RR"
  },
];

// Endpoint to get questions by subject
 // backend/routes/questionRoutes.js
 router.get("/", (req, res) => {
  const subject = req.query.subject;
  if (subject) {
    const filtered = questions.filter(
      (q) => q.subject.toLowerCase() === subject.toLowerCase()
    );
    return res.json(filtered);
  }
  res.json(questions);
});




export default router;
