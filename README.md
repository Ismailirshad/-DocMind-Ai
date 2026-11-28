# DocuMind AI

**An AI-powered document assistant that lets users upload PDF files,
retrieve information from their documents, and ask questions using
natural language.**

DocuMind AI combines document processing, retrieval-augmented generation
(RAG), and conversational AI in a secure web application. Users can
organize uploaded documents, select a document as chat context, and ask
questions. When the requested information is available in the selected
document, the assistant uses the document context; when it is not
available, the assistant can provide a general AI response rather than
treating the document as the only source of information.

## Key Features

### Document management

-   Upload PDF documents and provide document details such as a title
    and category.
-   View and search uploaded documents from the documents workspace.
-   Track document-processing progress and display document statistics.
-   Organize documents for use in later AI conversations.

### Retrieval-Augmented Generation (RAG)

-   Extract and split PDF content into manageable text chunks.
-   Generate vector embeddings for document chunks using the Gemini
    embedding API.
-   Store document chunks and their embeddings in MongoDB.
-   Retrieve relevant chunks using MongoDB Atlas Vector Search.
-   Use retrieved document context to ground answers in the user's
    uploaded content.

### Context-aware AI chat

-   Select a document to use as the context for a conversation.
-   Ask questions about the selected document using natural language.
-   If the answer is present in the retrieved document context, generate
    a document-grounded response.
-   If the requested information is not found in the selected document,
    allow the assistant to respond with general AI knowledge.
-   Support general questions when a document is not selected.
-   View previous conversations and continue a chat from chat history.

### Authentication and account security

-   User registration and sign-in.
-   JWT-based access-token authentication.
-   Refresh-token authentication using cookies.
-   Reusable protected-route authorization to validate the user and load
    account details.
-   Email verification and welcome-email flow.
-   Forgot-password flow.

### Rate limiting and API protection

-   Redis-backed rate limiting using Upstash Redis.
-   Apply rate limits to protect application endpoints from excessive
    requests.
-   Return HTTP `429 Too Many Requests` when a configured limit is
    exceeded.

### User and admin workspaces

-   User dashboard with document, indexed-page, and chat statistics.
-   Account settings page.
-   Admin dashboard for viewing user and usage information.
-   Paginated user listing in the admin workspace.

## Tech Stack

  Area               Technology
  ------------------ ---------------------------------------------------
  Framework          Next.js (App Router)
  UI                 React, TypeScript, Tailwind CSS
  Database           MongoDB
  Data modeling      Mongoose
  Generative AI      Google Gemini (Gemini 2.5 Flash)
  Embeddings         Gemini Embedding API
  Vector retrieval   MongoDB Atlas Vector Search
  Authentication     JWT access tokens and cookie-based refresh tokens
  Rate limiting      Upstash Redis
  Document input     PDF upload and text extraction

## How RAG Works in DocuMind AI

1.  **Upload:** A user uploads a PDF and supplies its document details.
2.  **Extract:** The application extracts text from the PDF.
3.  **Chunk:** Extracted text is divided into smaller overlapping chunks
    so relevant passages can be retrieved independently.
4.  **Embed:** The Gemini embedding API converts each chunk into a
    vector representation.
5.  **Store:** Document metadata, chunks, and embeddings are stored in
    MongoDB.
6.  **Retrieve:** When the user asks a question, the application
    searches for relevant chunks using MongoDB Atlas Vector Search.
7.  **Generate:** The retrieved context is supplied to Gemini to
    generate a response grounded in the document. If the requested
    information is not found in the selected document, the assistant can
    provide a general response.

## Getting Started

### Prerequisites

-   Node.js compatible with the version required by the project.
-   npm.
-   A MongoDB database (MongoDB Atlas is suitable).
-   A Google Gemini API key.
-   Upstash Redis credentials for the rate-limiting functionality.

### Installation

``` bash
git clone https://github.com/Ismailirshad/DocMind-Ai.git
cd docmind-ai
npm install
```

### Environment variables

Create a `.env.local` file in the project root. Add the variables used
by your implementation. A typical setup may include:

``` env
1.MONGO_URI
2.NEXT_PUBLIC_API_URL
3.ACCESS_SECRET
4.REFRESH_SECRET 

5.CLOUDINARY_API_SECRET 
6.CLOUDINARY_API_KEY
7.CLOUDINARY_CLOUD_NAME

8.GEMINI_API_KEY 
9.GOOGLE_CLIENT_ID 
10.GOOGLE_CLIENT_SECRET 
11.GOOGLE_REDIRECT_URI 

12.UPSTASH_REDIS_REST_UR 
13.UPSTASH_REDIS_REST_TOKEN 

14.EMAIL_USER 
15.EMAIL_PASS 

```

### Run in development

``` bash
npm run dev
```

Open <http://localhost:3000>.

### Build and run in production

``` bash
npm run build
npm start
```

`npm start` runs the production server and requires a successful
production build first.

## Security Notes

-   Keep secrets in environment variables and out of source control.
-   Validate authentication on protected server-side routes.
-   Apply rate limits to sensitive or resource-intensive endpoints.
-   Use secure cookie settings appropriate to the deployment
    environment.
-   Validate uploaded files and enforce appropriate file-size and type
    restrictions.
-   Avoid logging access tokens, refresh tokens, passwords, or other
    sensitive credentials.

## Project Structure

The project uses the Next.js App Router. The exact folder organization
may evolve, but the main areas are:

``` text
docmind-ai/
├── public/
├── src/
│   ├── app/             # App Router pages and API routes
│   ├── components/      # Reusable UI components
│   ├── lib/             # Shared utilities and service logic
│   └── models/          # MongoDB/Mongoose models
├── .env.local           # Local secrets (do not commit)
├── package.json
└── next.config.ts
```

Adjust this tree to match the current repository structure.

## Future Improvements

Potential areas for further development include automated tests for
authentication and retrieval flows, observability for
document-processing jobs, more granular authorization policies, and
evaluation of retrieval quality and answer accuracy.

## Author

**Ismail Irshad**
-   DocMind-ai: https://docmind-ai.ismailirshad.in
-   Portfolio: https://www.ismailirshad.in
-   GitHub: https://github.com/Ismailirshad
-   LinkedIn: https://www.linkedin.com/in/ismail-irshad

------------------------------------------------------------------------

**DocuMind AI** --- upload documents, find relevant information, and
have meaningful conversations with your files.
