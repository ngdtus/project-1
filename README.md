# project#1
Electronic Device Management and IT Support System for the Back Office

## Description
Choose a new project idea, define clearly what it is for and what it does, then set up its codebase following the SDLC (Software Development Life Cycle) structure. The goal is to practice thinking before building: anyone who opens the repository should understand the project's purpose, scope and progress without asking for a verbal explanation.

Requirements
 Choose a small, realistic problem from a real business or everyday domain, such as booking, inventory, learning, finance or internal tools. The project must be finishable by one intern, but complete enough to include data, user actions and a result.

Write docs/00.Objective.md
Problem statement: who has the problem, what it is, and why it matters.
Objective: one to three sentences on what the project achieves.
Target users: who uses the system and their main goals.
Scope: what is in and what is out.
Feature list: a table with Feature ID (F-01, F-02, …), Feature Name, Description, Priority (Must / Should / Could) and Scope (Core / Supporting / Optional).

prj1/
├── docs/
│   ├── 00.Objective.md
│   ├── 01.Analysis/
│   │   ├── F-01_Login_Logout.md
│   │   └── F-02_Feature_Name.md
│   ├── 02.Design/          # Wireframes, ERD, API contract, Mermaid diagrams
│   ├── 03.Testing/         # Test cases and test results per feature
│   └── 04.Deployment/      # Environment setup and deployment guide
├── src/                    # Source code
├── .gitattributes
└── README.md               # Project name, objective summary, how to run, status
Complete 00.Objective.md and 01.Analysis/ in this task. The other folders are created now and filled in the next phases.
Work on a feature branch and open a pull request for review.

Deliverables

Repository link with the structure above
00.Objective.md with the full feature list
One analysis file for each feature in 01.Analysis/