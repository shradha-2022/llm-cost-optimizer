"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

type Workload = {
  id: string;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: string;
  quality: string;
  repeatedPrefix: number;
  batchEligible: number;
};

const providers: Record<string, string[]> = {
  OpenAI: ["GPT-4.1", "GPT-4.1 mini", "GPT-4.1 nano"],
  Anthropic: ["Claude Sonnet", "Claude Haiku", "Claude Opus"],
  Google: ["Gemini Pro", "Gemini Flash", "Gemini Flash-Lite"],
  Mistral: ["Mistral Large", "Mistral Medium", "Mistral Small"],
  DeepSeek: ["DeepSeek Reasoner", "DeepSeek Chat"],
  Groq: ["Llama hosted on Groq"],
};

const createWorkload = (): Workload => ({
  id: crypto.randomUUID(),
  provider: "OpenAI",
  model: "GPT-4.1",
  requests: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  task: "chat",
  quality: "good_enough",
  repeatedPrefix: 0,
  batchEligible: 0,
});

function isValidWorkload(value: unknown): value is Workload {
  if (!value || typeof value !== "object") return false;

  const w = value as Record<string, unknown>;

  return (
    typeof w.id === "string" &&
    typeof w.provider === "string" &&
    w.provider in providers &&
    typeof w.model === "string" &&
    providers[w.provider].includes(w.model) &&
    typeof w.requests === "number" &&
    Number.isFinite(w.requests) &&
    typeof w.inputTokens === "number" &&
    Number.isFinite(w.inputTokens) &&
    typeof w.outputTokens === "number" &&
    Number.isFinite(w.outputTokens) &&
    typeof w.task === "string" &&
    ["chat", "classification", "summarization", "code", "rag", "agentic"].includes(w.task) &&
    typeof w.quality === "string" &&
    ["frontier", "good_enough", "cheapest"].includes(w.quality) &&
    typeof w.repeatedPrefix === "number" &&
    Number.isFinite(w.repeatedPrefix) &&
    typeof w.batchEligible === "number" &&
    Number.isFinite(w.batchEligible)
  );
}

export default function WorkloadForm() {
  const [workloads, setWorkloads] = useState<Workload[]>(() => [
    createWorkload(),
  ]);

  const [message, setMessage] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // STEP 1: Restore previously saved workloads
useEffect(() => {
  const timer = window.setTimeout(() => {
    try {
      const saved = localStorage.getItem("tokenwise-workloads");

      if (saved) {
        const parsed: unknown = JSON.parse(saved);

        if (
          Array.isArray(parsed) &&
          parsed.length > 0 &&
          parsed.every(isValidWorkload)
        ) {
          setWorkloads(parsed);
        }
      }
    } catch (error) {
      console.error("Could not restore workloads:", error);
    } finally {
      setIsLoaded(true);
    }
  }, 0);

  return () => window.clearTimeout(timer);
}, []);
  // STEP 2: Save only after restoration is complete
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(
        "tokenwise-workloads",
        JSON.stringify(workloads)
      );
    } catch (error) {
      console.error("Could not save workloads:", error);
    }
  }, [workloads, isLoaded]);

  // Update an individual workload field
  const updateWorkload = (
    id: string,
    field: keyof Workload,
    value: string | number
  ) => {
    setWorkloads((current) =>
      current.map((workload) =>
        workload.id === id
          ? { ...workload, [field]: value }
          : workload
      )
    );

    setMessage("");
  };

  // Add a new workload
  const addWorkload = () => {
    setWorkloads((current) => [...current, createWorkload()]);
    setMessage("");
  };

  // Remove a workload
  const removeWorkload = (id: string) => {
    setWorkloads((current) =>
      current.filter((workload) => workload.id !== id)
    );
  };

  // Change provider and update available models
  const handleProviderChange = (
    id: string,
    provider: string
  ) => {
    setWorkloads((current) =>
      current.map((workload) =>
        workload.id === id
          ? {
              ...workload,
              provider,
              model: providers[provider][0],
            }
          : workload
      )
    );
  };

  // Validate workload information
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const invalid = workloads.some(
      (w) =>
        !Number.isFinite(w.requests) ||
        w.requests < 1 ||
        !Number.isFinite(w.inputTokens) ||
        w.inputTokens < 0 ||
        !Number.isFinite(w.outputTokens) ||
        w.outputTokens < 0 ||
        w.repeatedPrefix < 0 ||
        w.repeatedPrefix > 100 ||
        w.batchEligible < 0 ||
        w.batchEligible > 100
    );

    if (invalid) {
      setMessage("Please enter valid workload values.");
      return;
    }

    setMessage(
      "Workloads saved successfully! Cost analysis is our next step."
    );

    console.log("Submitted workloads:", workloads);
  };

  return (
    <section
      id="analyze"
      className="mx-auto max-w-5xl px-6 py-20"
    >
      <div className="mb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
          Workload Analyzer
        </p>

        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Tell us about your AI usage
        </h2>

        <p className="mt-3 text-gray-400">
          Add your existing LLM workloads. We&apos;ll identify
          opportunities to reduce your API spending.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {workloads.map((workload, index) => (
          <div
            key={workload.id}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Workload {index + 1}
              </h3>

              {workloads.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeWorkload(workload.id)}
                  className="text-sm text-red-400 hover:text-red-300"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {/* Provider */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Provider
                </label>

                <select
                  value={workload.provider}
                  onChange={(e) =>
                    handleProviderChange(
                      workload.id,
                      e.target.value
                    )
                  }
                  className="form-input"
                >
                  {Object.keys(providers).map((provider) => (
                    <option key={provider} value={provider}>
                      {provider}
                    </option>
                  ))}
                </select>
              </div>

              {/* Model */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Current Model
                </label>

                <select
                  value={workload.model}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "model",
                      e.target.value
                    )
                  }
                  className="form-input"
                >
                  {providers[workload.provider].map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
                </select>
              </div>

              {/* Monthly requests */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Monthly Requests
                </label>

                <input
                  type="number"
                  min="1"
                  value={workload.requests}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "requests",
                      Number(e.target.value)
                    )
                  }
                  className="form-input"
                />
              </div>

              {/* Input tokens */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Average Input Tokens per Request
                </label>

                <input
                  type="number"
                  min="0"
                  value={workload.inputTokens}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "inputTokens",
                      Number(e.target.value)
                    )
                  }
                  className="form-input"
                />
              </div>

              {/* Output tokens */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Average Output Tokens per Request
                </label>

                <input
                  type="number"
                  min="0"
                  value={workload.outputTokens}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "outputTokens",
                      Number(e.target.value)
                    )
                  }
                  className="form-input"
                />
              </div>

              {/* Task */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Task Type
                </label>

                <select
                  value={workload.task}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "task",
                      e.target.value
                    )
                  }
                  className="form-input"
                >
                  <option value="chat">Chat</option>
                  <option value="classification">
                    Classification / Extraction
                  </option>
                  <option value="summarization">
                    Summarization
                  </option>
                  <option value="code">Code Generation</option>
                  <option value="rag">RAG / Q&A</option>
                  <option value="agentic">Agentic</option>
                </select>
              </div>

              {/* Quality */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Quality Requirement
                </label>

                <select
                  value={workload.quality}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "quality",
                      e.target.value
                    )
                  }
                  className="form-input"
                >
                  <option value="frontier">
                    Frontier quality required
                  </option>
                  <option value="good_enough">
                    Good enough quality
                  </option>
                  <option value="cheapest">
                    Cheapest model works
                  </option>
                </select>
              </div>

              {/* Repeated prefix */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Repeated Prompt Prefix (%)
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  value={workload.repeatedPrefix}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "repeatedPrefix",
                      Number(e.target.value)
                    )
                  }
                  className="form-input"
                />
              </div>

              {/* Batch eligible */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Batch Eligible Requests (%)
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  value={workload.batchEligible}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "batchEligible",
                      Number(e.target.value)
                    )
                  }
                  className="form-input"
                />
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addWorkload}
          className="rounded-lg border border-purple-500/50 px-5 py-3 text-sm font-semibold text-purple-300 hover:bg-purple-500/10"
        >
          + Add Another Workload
        </button>

        <div>
          <button
            type="submit"
            className="w-full rounded-xl bg-purple-600 px-6 py-4 font-semibold text-white transition hover:bg-purple-500 md:w-auto"
          >
            Analyze My AI Costs →
          </button>

          {message && (
            <p className="mt-4 text-sm text-green-400">
              {message}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}