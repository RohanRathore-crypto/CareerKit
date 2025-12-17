#!/usr/bin/env python3
"""
Simple generator for interview question dataset. Run to recreate or extend `data/questions_large.json`.
Generates a diverse set of prompts across topics and difficulties.
"""
import json
from random import choice, randint, seed
seed(42)

TOPICS = [
    'algorithms', 'system-design', 'frontend', 'backend', 'behavioral',
    'databases', 'devops', 'ml', 'security', 'concurrency'
]
DIFFICULTIES = ['easy', 'medium', 'hard']

templates = {
    'algorithms': [
        ('{n}. Array: Sliding window sum', 'Given an array and window size k, compute moving sums and discuss sliding-window optimization.'),
        ('{n}. Linked List: Reverse/Detect cycle', 'Implement reversal of a singly linked list and discuss cycle detection and complexity.'),
        ('{n}. Graph: Shortest path', 'Explain Dijkstra and alternatives; implement simplified version for non-negative weights.'),
        ('{n}. Sorting: Custom comparator', 'Design a sort using a custom comparator and discuss stability and complexity.'),
    ],
    'system-design': [
        ('{n}. Design: URL shortener', 'Design a scalable URL shortener service; include data model, API, and collision handling.'),
        ('{n}. Design: Chat system', 'Design a realtime chat system focusing on message delivery guarantees and scaling.'),
        ('{n}. Design: File storage', 'Design a file storage service with metadata indexing and chunking for large files.'),
    ],
    'frontend': [
        ('{n}. CSS: Responsive layout', 'Create a responsive card grid; discuss accessibility and performance.'),
        ('{n}. JS: Debounce vs Throttle', 'Explain debounce and throttle with examples and use-cases.'),
        ('{n}. React: State design', 'Discuss state placement and lifting state in a component tree; patterns for global state.'),
    ],
    'backend': [
        ('{n}. API: Rate limiting', 'Design and implement a rate-limiting strategy for an HTTP API.'),
        ('{n}. Caching: Cache invalidation', 'Discuss caching strategies and invalidation approaches in a web app.'),
        ('{n}. Authentication: Token-based', 'Design token-based auth, refresh tokens, and revocation strategy.'),
    ],
    'behavioral': [
        ('{n}. Behavioral: Failure postmortem', 'Describe a time you led a postmortem. Explain what went wrong and lessons learned.'),
        ('{n}. Behavioral: Conflict with teammate', 'Describe resolving conflict; highlight communication and outcome.'),
    ],
    'databases': [
        ('{n}. Database: Indexing', 'Explain B-tree and hash indexes and tradeoffs in read/write workloads.'),
        ('{n}. Database: Transactions', 'Discuss ACID properties and isolation levels with examples.'),
    ],
    'devops': [
        ('{n}. DevOps: CI/CD pipeline', 'Design a CI/CD pipeline for a microservices app with rollback and testing.'),
        ('{n}. DevOps: Observability', 'Outline monitoring and alerting strategy for production services.'),
    ],
    'ml': [
        ('{n}. ML: Model evaluation', 'Discuss precision, recall, AUC and tradeoffs for an imbalanced dataset.'),
        ('{n}. ML: Feature engineering', 'Describe approaches to feature engineering for tabular data.'),
    ],
    'security': [
        ('{n}. Security: XSS/CSRF', 'Explain XSS and CSRF and ways to mitigate them in a web app.'),
    ],
    'concurrency': [
        ('{n}. Concurrency: Locks vs Lock-free', 'Discuss locking primitives, deadlock avoidance and lock-free data structures.'),
    ],
}

questions = []
qid = 1
counts = {
    'algorithms': 200,
    'system-design': 60,
    'frontend': 60,
    'backend': 60,
    'behavioral': 80,
    'databases': 20,
    'devops': 20,
    'ml': 10,
    'security': 5,
    'concurrency': 5,
}

for topic, total in counts.items():
    for i in range(total):
        tpl = choice(templates.get(topic, [('{n}. Generic question','Describe approach')]))
        title = tpl[0].format(n=i+1)
        prompt = tpl[1]
        difficulty = DIFFICULTIES[ (i % len(DIFFICULTIES)) ]
        sample_answer = 'Outline a correct approach, mention complexity, and note trade-offs.'
        hint = 'Think about edge cases and complexity.'
        q = {
            'id': qid,
            'title': title,
            'topic': topic,
            'difficulty': difficulty,
            'prompt': prompt,
            'sample_answer': sample_answer,
            'hint': hint,
            'tags': [topic]
        }
        questions.append(q)
        qid += 1

# write file
with open('../data/questions_large.json', 'w', encoding='utf-8') as f:
    json.dump(questions, f, indent=2)

print(f'Wrote {len(questions)} questions to data/questions_large.json')
