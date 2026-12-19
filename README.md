# ResumeAI – AI-Powered Resume Builder

\<div align="center">   \<img src="[https://i.postimg.cc/xnTr6TCb/ResumeAI.png](https://i.postimg.cc/xnTr6TCb/ResumeAI.png)" alt="ResumeAI Project Banner" width="100%" />

&#x20; \<h2>ResumeAI\</h2>

**Build professional resumes with AI assistance.**

An AI-powered resume builder that helps users create, customize, analyze, and manage professional resumes.

[View GitHub Repository](https://github.com/Dikshasasane12/ResumeAI)

\</div>

---

## ✨ Features

- **AI-Powered Resume Generation:** Generate professional resume content using AI.
- **User Authentication:** Secure authentication using Clerk.
- **Real-Time Preview:** View resume changes instantly.
- **Resume Customization:** Edit personal details, experience, education, skills, and summaries.
- **Resume Image Upload:** Upload and manage resume profile images.
- **Resume Analysis:** Analyze resume content and identify improvement opportunities.
- **Responsive Design:** Access the application across different screen sizes.
- **Informational Pages:** About, Blog, Contact, Help Center, Privacy Policy, and Terms of Service.

## 🛠️ Tech Stack

| Category        | Technology                 |
| --------------- | -------------------------- |
| Frontend        | Next.js, React, TypeScript |
| Styling         | Tailwind CSS               |
| Authentication  | Clerk                      |
| Database        | MongoDB                    |
| AI Integration  | Gemini API                 |
| Package Manager | npm                        |
| Version Control | Git and GitHub             |

## 📁 Project Structure

```text
ResumeAI/
├── app/
│   ├── (auth)/
│   ├── about/
│   ├── blog/
│   ├── contact/
│   ├── help-center/
│   ├── privacy-policy/
│   ├── resume-analysis/
│   └── terms-of-service/
├── components/
│   ├── common/
│   └── layout/
├── lib/
│   └── actions/
├── public/
├── .env.local.example
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Install the following:

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/Dikshasasane12/ResumeAI.git
cd ResumeAI
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

Use `.env.local.example` as a reference and configure your own credentials.

Required environment variables include:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

MONGODB_URL=

GEMINI_API_KEY=

BASE_URL=http://localhost:3000
```

**Important:** Never commit `.env.local` or expose API keys, database passwords, or authentication secrets.

Obtain your credentials from:

- [Clerk](https://clerk.com/)
- [MongoDB Atlas](https://www.mongodb.com/)
- [Google AI Studio](https://aistudio.google.com/app/apikey)

### 4. Run the development server

```bash
npm run dev
```

Open:

[http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start development server     |
| `npm run build` | Build production application |
| `npm run start` | Start production server      |
| `npm run lint`  | Run linting, if configured   |

## 🔐 Security

- Keep API keys in environment variables.
- Never commit `.env.local`.
- Use `.env.local.example` only for placeholder values.
- Keep database credentials private.

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Submit a pull request.

## 👩‍💻 Developer

**Diksha Sasane**

GitHub: [@Dikshasasane12](https://github.com/Dikshasasane12)

---

⭐ If you find ResumeAI useful, consider starring the repository!

