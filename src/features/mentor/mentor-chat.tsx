"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/api-client";
import { cn } from "@/lib/utils";

type ChatMessage = {
  content: string;
  model?: string;
  role: "assistant" | "user";
};

const starterMessages: ChatMessage[] = [
  {
    content:
      "Halo! Aku Mentor AI. Tanya apa pun tentang strategi harga, stok, promo, atau profit simulasi.",
    role: "assistant",
  },
];

export function MentorChat({ simulationId }: { simulationId?: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>(starterMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(message = input) {
    if (!message.trim()) return;

    setMessages((current) => [...current, { content: message, role: "user" }]);
    setInput("");
    setLoading(true);

    try {
      const targetSimulationId = simulationId ?? "demo";
      const response = await apiFetch<{ message: string; model: string }>(`/api/simulations/${targetSimulationId}/mentor`, {
        json: { message, simulationId },
        method: "POST",
      });
      setMessages((current) => [
        ...current,
        { content: response.message, model: response.model, role: "assistant" },
      ]);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Mentor AI belum bisa menjawab.");
      setMessages((current) => [
        ...current,
        {
          content:
            "Fallback Mentor: cek kembali harga, stok, dan budget promo. Profit sering turun ketika biaya restock dan promo lebih besar dari omzet tambahan.",
          role: "assistant",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="min-h-[620px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-primary">Mentor AI</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
            Tanya strategi bisnismu.
          </h2>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          "Kenapa profit saya turun?",
          "Haruskah saya naikkan harga?",
          "Promo apa yang cocok besok?",
        ].map((question) => (
          <button
            className="rounded-full bg-soft-blue px-4 py-2 text-sm font-bold text-primary"
            key={question}
            onClick={() => sendMessage(question)}
          >
            {question}
          </button>
        ))}
      </div>
      <div className="mt-6 space-y-3">
        {messages.map((message, index) => (
          <div
            className={`rounded-2xl p-4 text-sm font-semibold ${
              message.role === "user"
                ? "ml-auto max-w-xl bg-primary text-white"
                : "max-w-3xl bg-surface-soft text-foreground"
            }`}
            key={`${message.role}-${index}`}
          >
            {message.role === "assistant" && message.model ? (
              <span className="mb-2 inline-flex rounded-full bg-white/70 px-2 py-1 text-[11px] font-extrabold text-primary">
                {message.model}
              </span>
            ) : null}
            {message.role === "assistant" ? (
              <FormattedMentorText content={message.content} />
            ) : (
              <p className="leading-6">{message.content}</p>
            )}
          </div>
        ))}
        {loading ? (
          <div className="max-w-xl rounded-2xl bg-surface-soft p-4 text-sm font-bold text-muted">
            Mentor sedang menganalisis...
          </div>
        ) : null}
      </div>
      <form
        className="mt-6 flex gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          sendMessage();
        }}
      >
        <Input
          onChange={(event) => setInput(event.target.value)}
          placeholder="Tulis pertanyaan untuk Mentor AI..."
          value={input}
        />
        <Button disabled={loading} type="submit">
          <Send size={17} />
          Kirim
        </Button>
      </form>
    </Card>
  );
}

function FormattedMentorText({ content }: { content: string }) {
  const blocks = content
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="space-y-4 text-[15px] leading-7">
      {blocks.map((block, index) => {
        const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
        const isList = lines.every((line) => /^(\d+\.|-)\s+/.test(line));

        if (isList) {
          return (
            <ul className="space-y-2 pl-5" key={`${block}-${index}`}>
              {lines.map((line) => (
                <li className="list-disc pl-1" key={line}>
                  <InlineMarkdown text={line.replace(/^(\d+\.|-)\s+/, "")} />
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p className={cn("max-w-[72ch]", index === 0 ? "mt-0" : "")} key={`${block}-${index}`}>
            <InlineMarkdown text={block} />
          </p>
        );
      })}
    </div>
  );
}

function InlineMarkdown({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);

  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong className="font-extrabold text-primary" key={`${part}-${index}`}>
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        ),
      )}
    </>
  );
}
