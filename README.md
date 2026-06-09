# ExamPrep AI 🎓✨

<!-- Badges -->
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Gemini](https://img.shields.io/badge/Gemini%202.5-Flash-blue?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

An AI-powered document summariser and study guide generator that converts your PDFs and PowerPoint presentations (`.pptx`) into structured study notes, concepts, and Q&As. Built with **Next.js**, **Gemini 2.5 Flash**, and **Google Search Grounding** for factual accuracy.

---

## 🌟 Features

- 📂 **Multi-format Ingestion**: Direct support for drag-and-drop uploads of PDF files and PowerPoint slides (`.pptx`/`.ppt`).
- 🔍 **Google Search Grounding**: Leverages Google Search integration via the Gemini API to search the web and automatically clarify or expand on ambiguous or incomplete textbook/slide topics.
- 🧠 **Smart Q&A Extraction**: Automatically scans your study materials, identifies implicit/explicit questions, and provides detailed answers.
- 📥 **Export to PDF**: Generate and download a beautifully typeset PDF version of your study guide using `html2pdf.js`.
- 🎨 **Modern Glassmorphic UI**: Premium dark mode experience with fluid animations, glowing glassmorphic elements, and full responsiveness.

---

## 🛠️ Tech Stack

* **Framework**: Next.js 16 (App Router)
* **LLM**: Gemini 2.5 Flash via the `@google/genai` SDK
* **Parsers**: `pdf-parse` (PDF processing) & `officeparser` (PowerPoint presentations)
* **PDF Utility**: `html2pdf.js`
* **Markdown Renderer**: `react-markdown`

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/exam-prep-ai.git
cd exam-prep-ai
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env.local` file in the root of the project:
```env
GEMINI_API_KEY=your_gemini_api_key
```

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

---

## 📂 Project Structure

```text
├── public/               # Static assets
└── src/
    └── app/
        ├── api/
        │   └── summarize/
        │       └── route.js   # File parsing + Gemini API & Grounding
        ├── layout.js          # Core template & page metadata
        ├── page.js            # Drag-and-drop dropzone & study guide generator UI
        └── globals.css        # Custom glassmorphic styling system
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
