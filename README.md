# SSSI BizSoft – AI Business Assistant

An AI-powered business chatbot for SSSI BizSoft Private Limited, built with React, Vite, Cloudflare Pages Functions, and Google Gemini.

## Live Demo
https://sssi-business-assistant.pages.dev

## GitHub Repository
https://github.com/SSSI-Business-Assistant/SSSI-Business-Assistant

## Features
- Professional, responsive chatbot interface.
- Welcome message and suggested business enquiries.
- Real-time AI-powered responses using Google Gemini.
- Chat history and conversation context.
- Loading indicator while the assistant responds.
- Retry option and API/network error handling.
- Empty message validation.
- Company-focused responses with instructions not to invent unknown business information.

## Company Services
The assistant can answer questions about:
1. Custom Software Development
2. AI Solutions and Automation
3. Website and Web Application Development
4. IT Staffing and Resource Augmentation
5. SEO, AEO and GEO Services
6. Business Process Automation

The assistant should not invent pricing, clients, projects, contact details, or guarantees.

## Technology Stack
- React
- Vite
- JavaScript
- CSS
- Google Gemini API
- Cloudflare Pages
- Cloudflare Pages Functions
- Wrangler CLI
- GitHub

## Project Structure
```text
SSSI-Business-Assistant/
├── functions/
│   └── api/
│       └── chat.js
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## Run Locally

Install dependencies:

```bash
npm install
```

Build the application:

```bash
npm run build
```

For local Cloudflare Pages Functions testing, create a `.dev.vars` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Keep `.dev.vars` private. Never commit API keys to GitHub.

Run the Pages project locally:

```bash
npx wrangler pages dev dist
```

## Environment Variable

The application requires this secret:

| Variable | Purpose |
|---|---|
| GEMINI_API_KEY | Authenticates requests to the Google Gemini API |

Configure it in Cloudflare Pages under Settings → Variables and Secrets, or using Wrangler:

```bash
npx wrangler pages secret put GEMINI_API_KEY --project-name sssi-business-assistant --env production
```

Never expose the API key in frontend code or public repositories.

## Deployment

The project is connected to GitHub and deployed through Cloudflare Pages.

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Functions directory: `functions`

Push changes to the main branch to trigger a production deployment.

## API Endpoint

```text
POST /api/chat
```

The frontend sends conversation messages to the Cloudflare Pages Function. The function validates the request, reads the Gemini API key from the server-side environment, and forwards the request to Google Gemini.

## Error Handling
- Empty messages are rejected.
- Missing API configuration returns an error.
- API failures are handled and shown to the user.
- Users can retry failed requests.

## AI Model and API Explanation

Google Gemini is used as the language model. The application sends the conversation context to Gemini through a server-side Cloudflare Pages Function. The API key remains on the server and is not included in browser requests.

The system prompt provides company information and instructs the assistant to avoid making up unsupported business facts.

## Demo Video

A 2–3 minute demonstration video should show:
1. Opening the live chatbot.
2. Welcome message and interface.
3. Asking about company services.
4. Asking a question about unavailable pricing.
5. Demonstrating error handling or retry behavior.

## Important Notes
AI-generated responses may contain mistakes. Important business information should be verified with the company.
