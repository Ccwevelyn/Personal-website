export const APPLICATION_SKILL_README_MARKDOWN = `# AI-driven Master Application

While applying to several master's programmes, I looked back at how I was actually keeping track and turned that into a **procedure I can run again**.

The skill is the form. The result is a **collection**, not a write-up: one \`Application\` folder, three blank workbooks, and \`SKILL.md\` for which cells may be filled.

---

# Why I wrote it down

Deadlines, language rules, essay prompts, and letter counts sat on different school sites. My own progress lived in my head.

Writing a note would only describe that. This kit is the steps: what goes in the folder, which sheet holds which fact, and which cells stay mine to update.

---

# The collection

\`\`\`text
Application/
├── Application files/
├── Essays/
└── Management/
    ├── Programme information.xlsx
    ├── Programme status (Timeline).xlsx
    └── Recommendation plan.xlsx
\`\`\`

The init script only creates this folder and copies the blank templates. Looking up official pages, filling the sheets, and creating essay files are done by the assistant from \`SKILL.md\`. It is not a crawler, an auto-submit tool, or a desktop app.

---

# Three workbooks

| Workbook | What it holds | Who fills it |
| --- | --- | --- |
| **Programme information** | One row per programme: language, other tests, letter count, essay prompt, other files, deadline, and the course link | Official programme or graduate-school pages only. Each filled cell ends with that page's URL |
| **Programme status (Timeline)** | Link, deadline, notes, and fee when the official page states them | **Submitted, references, interview, status, and RMB stay mine** |
| **Recommendation plan** | Teacher, role, course, email, phone, how many letters, whether they agreed, current progress | Blank until I type the teacher in. Nothing is invented |

If an essay prompt appears only after registration, the cell says so. It does not invent a title. School and programme names stay as I typed them.

---

# Quick start

Copy this into an assistant that can read the repo, browse official pages, and edit \`.xlsx\`. It asks for the save location, the intake, and the school list before it writes anything.

\`\`\`text
Use this GitHub project to organize my master's applications:
https://github.com/Ccwevelyn/AI-driven-master-application
Download the project into the current workspace and read and follow SKILL.md. First ask me, together, for the destination directory, entry year/term, and university/programme list. After I answer, create the application folder, research official sources, and fill the Excel workbooks. Return working file links and unresolved items. Preserve my original programme names and existing data, cite official sources for admission information, and do not register, sign in to, or submit applications.
\`\`\`

Or create the empty folder yourself. Node.js 22, no npm packages. The path is the **parent** directory. The script creates the application folder inside it.

\`\`\`powershell
node scripts/init-application-folder.mjs --dry-run "C:\\Users\\YourName\\Desktop"
node scripts/init-application-folder.mjs "C:\\Users\\YourName\\Desktop"
\`\`\`

\`disable-model-invocation: true\`: where an assistant supports that field, this skill runs only when I call it.

---

# Limits

* Official pages and the files they link. A missing line is not written as "not required".
* Past deadlines are not guessed forward into this round.
* No account registration, no login, no submission, no result prediction.
* Existing workbooks, my progress notes, and recommender details are kept.

---

# Read it elsewhere

* Walkthrough: [How to keep application information and progress in order](https://beenthere-note.netlify.app/en/posts/2026-12-15-application-progress/)
* Repo: [github.com/Ccwevelyn/AI-driven-master-application](https://github.com/Ccwevelyn/AI-driven-master-application)
`;
