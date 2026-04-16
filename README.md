# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


The below steps i ahve to deploy the this file to get in into live 
1. Project Setup
- Initialized project using Vite.
- Created frontend structure with React.

2. Git Initialization
- Ran git init
- Configured username and email
- Added files using git add .
- Created initial commit

3. GitHub Connection
- Added remote repository
- Attempted push to GitHub

4. Issue Faced
- GitHub Push Protection error (GH013)
- Reason: API key (Anthropic) exposed in code

5. Fix Applied
- Removed API key from App.jsx
- Replaced with environment variable:
  import.meta.env.VITE_API_KEY

6. Environment Setup
- Created .env file in project root
- Added:
  VITE_API_KEY=your_api_key

7. Security Fix
- Added .env to .gitignore
- Prevented sensitive data from being tracked

8. Major Issue
- API key still present in Git history
- GitHub continued blocking push

9. Final Solution
- Deleted .git folder (reset history)
- Reinitialized Git
- Added clean files
- Created fresh commit
- Successfully pushed to GitHub

10. Verification
- Checked GitHub repo (no .env file)
- Verified no API key in code
- Ran project using npm run dev

11. API Testing
- Used browser DevTools (Network tab)
- Verified API requests and responses

12. Important Learnings
- Never commit API keys
- Use .env for secrets
- Always add .env to .gitignore
- GitHub push protection prevents leaks

13. Future Improvements
- Move API calls to backend (Node.js)
- Secure API keys server-side

14. Used vercel to to deploy my project to get the url for this project live access from any where in any devie
    Add new-> project -> connect git-> select the reposiroy job-portal -> keep the default settings.
