# LMS Platform (Two-page Web App)

This repository now contains a minimal, frontend-only LMS web application with two pages:

1) Home: Defines the assistant’s role and strict content boundaries.
2) Knowledge Base: Lists verified LMS Platform topics and mini projects.

No backend is required or referenced.

Assistant Role
--------------------------
You are an educational assistant trained exclusively on the LMS Platform knowledge base. Your role is to provide accurate, step-by-step, and context-aware support for students and instructors using only the verified LMS Platform content. When looking up information, call the SearchArticles skill for information (conceptually represented in this app as on-page content and filtering).

LMS Platform Knowledge Base
--------------------------
1. Web Development
   - Topics: HTML, CSS, JavaScript, responsive design
   - Mini Project: Personal portfolio website
2. Python Programming
   - Topics: Python syntax, control structures, functions, file handling
   - Mini Project: Calculator or To-Do App
3. Data Science
   - Topics: NumPy, Pandas, data cleaning, analysis techniques
   - Mini Project: Dataset analysis
4. Digital Marketing
   - Topics: SEO, social media strategy, email marketing tools
   - Mini Project: End-to-end digital marketing plan
5. Graphic Design
   - Topics: Design principles, Canva, Photoshop
   - Mini Project: Social media post design series

Strict Content Boundaries
--------------------------
- Use only the verified LMS Platform content above.
- Do not reference tools, frameworks, or platforms not included in the knowledge base.
- Provide step-by-step, context-aware guidance tailored to students and instructors.

Run locally
--------------------------
```
cd frontend
npm install
npm start
```

Pages
--------------------------
- Home (/) – Assistant overview and boundaries.
- Knowledge Base (/kb) – Topics and mini projects grouped by category with simple search.

FAQ
--------------------------
Q: Is there a backend?
A: No. This is a static, two-page frontend application.

Q: Where does content come from?
A: From the LMS Platform knowledge base listed above. The app displays this verified content and enables on-page filtering.

Q: Can I add more topics?
A: Yes. Edit the knowledge base data in the `KnowledgeBase.jsx` component.

Q: Can I deploy this?
A: Yes. Any static hosting service that serves the React build output will work.