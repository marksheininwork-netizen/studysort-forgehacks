# StudySort — explainable local machine learning for study tasks

A new browser-based prototype prepared for review during the ForgeHacks December 2026 period on Dec 26. Open index.html directly in a browser. No dependencies, server, credentials, subscriptions, or Internet access are required.

## Problem
Students can have a mix of homework, tests, and practice tasks. Automatically categorizing assignments could help them make a useful study plan while retaining control over decisions.

## What is real ML here?
A multinomial Naive Bayes text classifier learns token frequencies and class priors from 30 fictional labeled English examples across Math, Science, Writing, Languages, and History. Laplace smoothing handles zero frequencies and a log-sum-exp calculation normalizes scores. Explanations list words with positive evidence for the leading class compared with the runner-up. The tool flags uncertainty if fewer than two known tokens occur, the leader score is below 55%, or the lead is under 20 points. Adding labeled feedback retrains the model from scratch in browser memory, and resetting removes the feedback. There is no external AI API or simple keyword-rule wrapper.

## Run and test
- Double-click index.html or serve the folder using python -m http.server 8000.
- Run `node test.js`. Results from Dec 26: 15/15 held-out synthetic examples correct; tests also verify unknown-text abstention, feedback learning, evidence and normalized scores.
- The evaluation is a small deliberately constructed benchmark, not real-world accuracy or independent validation. The model is English-only, sensitive to the vocabulary and cannot recognize all multi-subject tasks. Numerical scores are not calibrated real-world probabilities.
- No user data is persisted or transmitted. Only fictional test text should be used.

## Demo outline (review and adapt before recording)
1. Explain how mixed school tasks can be hard to organize; this prototype is a learning aid, not a grading or decision system.
2. Click Math. Show ranked subject scores and the supporting token evidence.
3. Click Uncertain example. Show the explicit uncertainty indicator and no evidence.
4. Change the text to three new words (e.g., choropleth topographic cartography). Sort; choose History and Teach, then show how the prediction changes. Reset and show the original model.
5. Show the fixed synthetic confusion matrix and explain the 15-example limitation.
6. Explain privacy and the actual mathematical ML method; disclose that ChatGPT helped implement the code.

## Submission integrity
This prototype was AI-assisted and produced as a draft for the student's own review. ForgeHacks rules permit AI coding tools, but an entrant must satisfy their own eligibility, contribution and other requirements. Do not present this as personally authored, reviewed, or submitted by the student unless those facts are true. The source has been published for review; the competition submission remains a draft. No student review is claimed. Student should review, run, understand and direct the work, add their own meaningful improvement, choose an eligible track, and submit themselves if appropriate. Official rules: https://forgehacks-december-2026.devpost.com/rules
