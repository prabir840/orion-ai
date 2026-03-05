This is the [assistant-ui](https://github.com/assistant-ui/assistant-ui) minimal starter project.

## Getting Started

### 1. Configure Environment Variables

Add your OpenAI API key to a `.env.local` file:

```
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 2. Install Dependencies

```bash
npm install
# or

# my-app

This project is a Next.js application with a custom component library and API routes. It is currently in development and includes the following structure:

## Project Structure

- `app/` — Main application folder
	- `page.tsx` — Main page
	- `layout.tsx` — App layout
	- `assistant.tsx` — Assistant UI logic
	- `api/chat/route.ts` — API route for chat functionality
- `components/` — Reusable UI and assistant components
	- `assistant-ui/` — Assistant UI elements (attachments, markdown, thread, etc.)
	- `ui/` — General UI components (avatar, button, dialog, etc.)
- `lib/` — Utility and helper functions
- `public/` — Static assets
- `globals.css` — Global styles


## Getting Started

### Step-by-Step Commands for Windows

1. **Open PowerShell** (or Command Prompt) and navigate to your project directory:

	```powershell
	cd "C:\Users\prabi\Desktop\new ai\my-app"
	```

2. **Install dependencies** (requires pnpm):

	```powershell
	pnpm install
	```

3. **Run the development server:**

	```powershell
	pnpm dev
	```

4. **Open your browser and visit:**

	[http://localhost:3000](http://localhost:3000)

---

## Development Notes

- Edit main pages in `app/page.tsx` and layouts in `app/layout.tsx`.
- Add or update UI components in `components/ui/`.
- API endpoints can be found in `app/api/`.
- Utility functions are in `lib/`.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

## Deployment

You can deploy this app on [Vercel](https://vercel.com/) or any platform supporting Next.js.

---

_This README was last updated: February 26, 2026._
