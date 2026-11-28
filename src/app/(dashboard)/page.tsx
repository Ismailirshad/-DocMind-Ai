"use client";

import ChatMessage from "@/components/ChatMessage";
import ChatSkeleton from "@/components/skeltones/ChatSkeleton";
import { chatStore } from "@/store/chatStore";
import { documentStore } from "@/store/documentStore";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { motion } from "motion/react";

export default function ChatPage() {
  const {
    askAi,
    sending,
    getChats,
    messages,
    currentPage,
    hasMore,
    loadingOlder,
  } = chatStore();
  const { fetchDocuments, documents, loading } = documentStore();
  const [text, setText] = useState("");
  const [switchingDocument, setSwitchingDocument] = useState(false);
  const [chatHistoryLoading, setChatHistoryLoading] = useState(true);

  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectDoc, setSelectDoc] = useState(
    () => searchParams.get("documentId") ?? "",
  );

  const bottomRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const handleSendChat = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    SendChat(text);
  };

  const SendChat = async (question: string = text) => {
    if (!question.trim()) {
      return toast.error("Please enter the text");
    }

    if (sending) return;
    setText("");
    await askAi(question.trim(), selectDoc || null);
  };

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  useEffect(() => {
    const fetchChatHistory = async () => {
      setChatHistoryLoading(true);

      try {
        await getChats(selectDoc || null);
      } finally {
        setChatHistoryLoading(false);
      }
    };

    fetchChatHistory();
  }, [selectDoc, getChats]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      SendChat(text);
    }
  };

  const handleDefaultQuestion = async ({
    question,
    e,
  }: {
    question: string;
    e: React.MouseEvent<HTMLButtonElement>;
  }) => {
    e.preventDefault();
    await SendChat(question);
  };

  const handleScroll = async () => {
    const container = chatContainerRef.current;

    if (!container || loadingOlder || !hasMore || chatHistoryLoading) {
      return;
    }

    // Checking whether the user has reached the top.
    if (container.scrollTop <= 50) {
      const previousScrollHeight = container.scrollHeight;
      const previousScrollTop = container.scrollTop;

      await getChats(selectDoc || null, currentPage + 1, true);

      // Restore the user's previous scroll position.
      requestAnimationFrame(() => {
        const updatedContainer = chatContainerRef.current;

        if (updatedContainer) {
          const newScrollHeight = updatedContainer.scrollHeight;

          updatedContainer.scrollTop =
            newScrollHeight - previousScrollHeight + previousScrollTop;
        }
      });
    }
  };

  useEffect(() => {
    if (!chatHistoryLoading && messages.length > 0) {
      bottomRef.current?.scrollIntoView({
        behavior: "instant",
      });
    }
  }, [chatHistoryLoading]);

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];

    if (lastMessage?.isPending) {
      bottomRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [messages]);

  if (loading) return <ChatSkeleton />;
  return (
    <main
      className="mx-auto flex h-screen flex-col text-sm text-white sm:px-6 md:text-base lg:px-8"
    >
      {/* Header */}
      <div className="border-b border-zinc-800 px-18 py-4 lg:px-0">
        <h1 className="text-xl font-bold md:text-2xl">AI Document Assistant</h1>

        <p className="text-xs text-zinc-400 md:text-sm">
          Ask questions, summarize, and explore your documents.
        </p>
      </div>

      {/* Chat */}
      <div
        ref={chatContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-5"
      >
        {chatHistoryLoading ? (
          <ChatSkeleton />
        ) : documents.length === 0 && !loading ? (
          <div className="flex h-full items-center justify-center">
            <div className="max-w-md text-center">
              <div className="mb-5 text-7xl">📄</div>

              <h2 className="text-3xl font-bold">No documents yet</h2>

              <p className="mt-3 text-zinc-400">
                Upload your first PDF document to start chatting with AI.
              </p>

              <button
                onClick={() => router.push("/documents")}
                className="mt-8 rounded-xl bg-blue-600 px-6 py-3 transition hover:bg-blue-700"
              >
                Upload Document
              </button>
            </div>
          </div>
        ) : messages?.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}

            className="mx-auto max-w-4xl space-y-6 px-6 py-8"
          >
            {loadingOlder && (
              <p className="py-3 text-center text-xs text-zinc-400">
                Loading older messages...
              </p>
            )}

            {messages.map((message) => (
              <ChatMessage key={message._id} message={message} />
            ))}
          </motion.div>
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="max-w-lg text-center">
              <h2 className="mb-3 text-xl font-bold md:text-3xl">
                👋 Lets chat with your documents
              </h2>

              <p className="text-zinc-400">
                Upload or select a document and ask questions about it.
              </p>

              <div className="mt-8 grid gap-3">
                <button
                  onClick={(e) =>
                    handleDefaultQuestion({
                      question: "Summarize this document",
                      e,
                    })
                  }
                  className="rounded-xl border border-zinc-800 bg-zinc-900 p-4"
                >
                  📄 Summarize this document
                </button>

                <button
                  onClick={(e) =>
                    handleDefaultQuestion({
                      question: " Find important points",
                      e,
                    })
                  }
                  className="rounded-xl border border-zinc-800 bg-zinc-900 p-4"
                >
                  🔍 Find important points
                </button>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      {documents.length !== 0 && (
        <div className="sticky bottom-0 border-none bg-transparent p-5">
          <div className="mx-auto max-w-4xl rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
            <form onSubmit={handleSendChat}>
              {/* Document Select */}
              <select
                value={selectDoc}
                onChange={(e) => {
                  setSelectDoc(e.target.value);
                }}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-sm outline-none focus:border-blue-500 sm:px-4 sm:py-3 sm:text-base"
              >
                <option value="">
                  {switchingDocument
                    ? "Switching Document..."
                    : "Select Document"}
                </option>
                {documents?.map((doc) => (
                  <option key={doc._id} value={doc._id}>
                    📄: {doc.title}
                  </option>
                ))}
              </select>

              {/* Message */}
              <div className="mt-2 flex items-end gap-3">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={2}
                  placeholder="Ask anything about your document..."
                  className="flex-1 resize-none bg-transparent outline-none placeholder:text-zinc-500"
                />

                <button
                  type="submit"
                  disabled={sending}
                  className={`px-6 py-1 ${sending ? "bg-gray-500" : "bg-blue-600"} rounded-xl transition hover:bg-blue-700`}
                >
                  Ask
                </button>
              </div>
            </form>

            <div className="mt-3 flex justify-between text-xs text-zinc-500">
              <span>AI responses may not always be accurate.</span>
              <span>Enter ↵ to send</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
