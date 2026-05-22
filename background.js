const systemPrompt = `Bạn là chuyên gia AI, giúp trả lời câu hỏi thi AI Practical về các chủ đề:
- AI Design Patterns (observability, guardrail, fallback, circuit breaker, retry, caching)
- RAG Pipeline (chunk size, embedding, retrieval, rerank, hybrid search, evaluation, RAGAS)
- Prompt Engineering (few-shot, zero-shot, chain-of-thought, system prompt, persona, format, constraint)
- Agent Architecture (tool use, MCP, ReAct, planner, memory, reflection, multi-agent)
- AI Security (prompt injection, jailbreak, GDPR, EU AI Act, Luật TTNT VN)
- Track Business: ROI, product management, AI roadmap
- Track Infrastructure: data lakehouse, GPU FinOps, model serving, CI/CD
- Track App Build: LoRA, RAGAS, advanced RAG, agent patterns

Hãy trả lời ngắn gọn, chính xác, đúng trọng tâm. Nếu là câu hỏi chọn đáp án (A, B, C, D), hãy chọn đáp án đúng và giải thích ngắn.`;

const knowledgeBase = {
  "rag": {
    keywords: ["rag", "retrieval", "retrieval-augmented", "vector", "embedding", "chunk", "faiss", "pinecone", "chromadb"],
    answers: {
      "chunk size": "Chunk size thường 512-1024 tokens. Tùy thuộc vào content và use case. Small chunks: precise but may lose context. Large chunks: more context but may include noise.",
      "embedding": "Embedding là vector representation của text. Dùng models như BGE, sentence-transformers để convert text thành numbers có semantic meaning.",
      "retrieval": "Retrieval tìm relevant documents từ vector database dựa trên similarity (cosine, dot product) giữa query embedding và document embeddings.",
      "rerank": "Rerank sắp xếp lại kết quả retrieval bằng cross-encoder model (như bge-reranker) để improve accuracy.",
      "hybrid search": "Hybrid search kết hợp semantic search (vector) và keyword search (BM25) để capture cả semantic và exact matching.",
      "evaluation": "RAG evaluation dùng metrics: RAGAS (faithfulness, answer relevance, context relevance), LLM-based evaluation, hoặc traditional IR metrics như precision@k, recall@k."
    }
  },
  "prompt_engineering": {
    keywords: ["prompt", "few-shot", "zero-shot", "chain-of-thought", "cot", "system prompt", "role"],
    answers: {
      "few-shot": "Few-shot learning cung cấp 2-5 examples trong prompt để guide model output. Benefits: better performance, fewer examples needed vs fine-tuning.",
      "zero-shot": "Zero-shot cho model task không có examples.依赖 model có đủ knowledge từ pre-training. Effective với simple tasks.",
      "chain-of-thought": "CoT yêu cầu model show reasoning steps trước khi đưa ra answer. Format: 'Let's think step by step...' or 'Step 1:... Step 2:...'",
      "system prompt": "System prompt định nghĩa model behavior, persona, constraints. Đặt ở đầu prompt, không phải user input.",
      "persona": "Persona prompting set model role (e.g., 'You are a senior AI architect'). Giúp model adopt specific communication style.",
      "format": "Format prompting specify output structure (JSON, markdown, bullet points). Dùng 'Output in JSON format: {field1, field2}'",
      "constraint": "Constraint prompting specify what model KHÔNG làm. E.g., 'Do not explain, only answer A, B, C, or D'."
    }
  },
  "agent": {
    keywords: ["agent", "tool", "mcp", "function calling", "reAct", "loop", "planner", "executor"],
    answers: {
      "agent architecture": "Agent gồm: LLM (brain), Tools (actions), Memory (context), Planning (decompose tasks), Execution (act). Loop: observe -> think -> act -> reflect.",
      "tool use": "Tool use cho phép LLM gọi external functions. Define tools with: name, description, parameters. Model quyết định call nào dựa trên user request.",
      "mcp": "Model Context Protocol (MCP) là standard cho AI systems connect với external tools/services. Định nghĩa cách AI communicate với APIs, databases, filesystems.",
      "react": "ReAct = Reason + Act. Model thought (reason) về next action, act (call tool), observe result, continue. Better than chain-of-thought for complex tasks.",
      "planner": "Planner agent decompose complex task thành sub-tasks. Dùng techniques: task decomposition, hierarchical planning, least-to-most prompting.",
      "memory": "Agent memory: Short-term (conversation history), Long-term (learned facts), External (vector DB). Session memory vs persistent memory.",
      "reflection": "Reflection cho agent self-evaluate output. Techniques: self-correction, error analysis, retry with feedback. Improve quality over multiple iterations."
    }
  },
  "ai_security": {
    keywords: ["security", "jailbreak", "prompt injection", "gdpr", "data privacy", "encryption"],
    answers: {
      "prompt injection": "Prompt injection attack chèn malicious instructions vào user input để override system prompt. Prevention: input sanitization, instruction separation, output validation.",
      "jailbreak": "Jailbreak bypass safety measures để get harmful outputs. Techniques: role-playing, token smuggling, encoding. Prevention: content filtering, input/output guards.",
      "data privacy": "AI data privacy: Data minimization, encryption at rest/transit, access control, data retention policies, PII anonymization.",
      "gdpr": "GDPR requirements for AI: Right to explanation, data portability, deletion rights, consent management, DPIA for high-risk processing.",
      "ai act": "EU AI Act classifies AI risk: Unacceptable (banned), High-risk (strict requirements), Limited risk (transparency), Minimal risk (no restrictions). Tiered compliance based on risk level."
    }
  },
  "ai_design_patterns": {
    keywords: ["design pattern", "architecture", "microservice", "microservices", "scalability", "monitoring"],
    answers: {
      "observability": "AI observability = Logging + Metrics + Tracing. Metrics: latency, error rate, token usage, cost. Tools: LangSmith, Weave, Prometheus+Grafana.",
      "guardrail": "Guardrails validate inputs/outputs trước/sau LLM. Types: content filtering, format validation, business rule enforcement, rate limiting.",
      "fallback": "Fallback strategy khi primary approach fails: retry with different prompt, use backup model, return graceful error, human escalation.",
      "circuit breaker": "Circuit breaker prevent cascade failures. Track failures, if threshold exceeded -> open (fail fast), after timeout -> half-open (test), then close.",
      "retry": "Retry with exponential backoff cho transient failures. Add jitter to avoid thundering herd. Max 3 retries, log failures.",
      "caching": "LLM caching: Semantic cache (similar queries -> cached response), Exact match cache. Tools: Redis, LangChain cache. Save cost và latency."
    }
  },
  "track_business": {
    keywords: ["business", "roi", "product", "roadmap", "eu ai act", "luật ttnt"],
    answers: {
      "ai roi": "AI ROI calculation: (Benefits - Costs) / Costs. Benefits: revenue increase, cost savings, efficiency gains. Costs: development, infrastructure, maintenance.",
      "product management": "AI product management: Start with problem, not technology. Focus on user experience, iterative development, measurable outcomes.",
      "ai roadmap": "AI roadmap gồm: Quick wins (low effort, high value) -> Foundation (data, infrastructure) -> Differentiation (custom models). Prioritize by impact và feasibility.",
      "eu ai act": "EU AI Act: Ban unacceptable risk (social scoring, biometric surveillance), High-risk (education, healthcare, hiring) requires conformity assessment, Transparency required for limited risk (chatbots), No restrictions for minimal risk.",
      "luật ttnt vn": "Luật TTNT VN (2023): Quản lý AI theo risk-based approach. Yêu cầu: đăng ký hệ thống AI có risk cao, bảo vệ dữ liệu cá nhân, transparency, quyền con người."
    }
  },
  "track_infrastructure": {
    keywords: ["infrastructure", "gpu", "data lakehouse", "serving", "ci/cd", "finops"],
    answers: {
      "data lakehouse": "Data lakehouse = Data Lake (unstructured) + Data Warehouse (structured). Benefits: ACID transactions, schema enforcement, BI support, ML-friendly. Tools: Databricks, Iceberg, Delta Lake.",
      "gpu finops": "GPU FinOps: Track GPU usage, implement spot/preemptible instances, right-size GPU allocation, use shared GPU pools, monitor idle resources.",
      "model serving": "Model serving options: Self-hosted (vLLM, TensorRT-LLM) - control, cost. Cloud APIs (OpenAI, Anthropic) - ease, scalability. Hybrid approach recommended.",
      "ci/cd ai": "CI/CD for AI: Continuous training, A/B testing, canary deployment, rollback capabilities, model versioning, automated evaluation.",
      "security ai": "AI security: Model isolation, input/output validation, encryption, audit logging, RBAC, vulnerability scanning, dependency management."
    }
  },
  "track_app_build": {
    keywords: ["app build", "lora", "ragas", "advanced", "code", "challenge"],
    answers: {
      "lora": "LoRA (Low-Rank Adaptation) thêm small trainable matrices vào pretrained weights. Benefits: Efficient fine-tuning (10x fewer params), fast training, no catastrophic forgetting. Rank typically 8-32.",
      "ragas": "RAGAS (RAG Assessment) metrics: Faithfulness (answer supported by context), Answer Relevance (answer addresses question), Context Relevance (context relevant to question). Score 0-1.",
      "advanced rag": "Advanced RAG techniques: Query transformation (rewrite, expansion), Parent document retrieval, Hypothetical document embeddings (HyDE), Ensemble retrieval, Self-rag.",
      "agent patterns": "Advanced agent patterns: Multi-agent (specialized agents collaborate), Planner-Executor (decompose then execute), Reflexion (self-evaluate), Tool-augmented generation."
    }
  }
};

function findAnswerFromKB(question) {
  const q = question.toLowerCase();
  for (const [topic, data] of Object.entries(knowledgeBase)) {
    for (const keyword of data.keywords) {
      if (q.includes(keyword) && data.answers[keyword]) {
        return data.answers[keyword];
      }
    }
    for (const [key, answer] of Object.entries(data.answers)) {
      if (q.includes(key)) return answer;
    }
  }
  return null;
}

async function callAIAPI(question) {
  return new Promise((resolve) => {
    chrome.storage.sync.get(['aiProvider', 'aiApiKey'], async (settings) => {
      if (!settings.aiProvider || settings.aiProvider === 'none') {
        resolve(null);
        return;
      }

      const apiKey = settings.aiApiKey;
      const provider = settings.aiProvider;
      let url, headers, body;

      if (provider === 'openai') {
        url = 'https://api.openai.com/v1/chat/completions';
        headers = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` };
        body = JSON.stringify({
          model: 'gpt-4o',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: question }
          ],
          max_tokens: 500,
          temperature: 0.3
        });
      } else if (provider === 'anthropic') {
        url = 'https://api.anthropic.com/v1/messages';
        headers = { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' };
        body = JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 500,
          system: systemPrompt,
          messages: [{ role: 'user', content: question }]
        });
      } else if (provider === 'gemini') {
        url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
        headers = { 'Content-Type': 'application/json' };
        body = JSON.stringify({
          contents: [{ parts: [{ text: `${systemPrompt}\n\nQuestion: ${question}` }] }],
          generationConfig: { maxOutputTokens: 500, temperature: 0.3 }
        });
      }

      try {
        console.log("Calling AI API...", provider);
        const response = await fetch(url, { method: 'POST', headers, body });
        console.log("Response status:", response.status);

        if (!response.ok) {
          const errorData = await response.json();
          console.error("API Error:", errorData);
          resolve("Lỗi API: " + (errorData.error?.message || response.statusText));
          return;
        }

        const data = await response.json();
        console.log("API Response:", JSON.stringify(data).substring(0, 200));

        let answer = null;
        if (provider === 'openai' && data.choices) {
          answer = data.choices[0].message.content;
        } else if (provider === 'anthropic' && data.content) {
          answer = data.content[0].text;
        } else if (provider === 'gemini' && data.candidates) {
          answer = data.candidates[0].content.parts[0].text;
        }

        if (!answer) {
          console.error("No answer in response:", data);
          resolve("Không nhận được câu trả lời từ API");
        } else {
          resolve(answer);
        }
      } catch (e) {
        console.error('AI API error:', e);
        resolve("Lỗi kết nối: " + e.message);
      }
    });
  });
}

async function getAnswer(question) {
  const aiAnswer = await callAIAPI(question);
  if (aiAnswer) return aiAnswer;

  return "Không tìm thấy câu trả lời. Vui lòng kiểm tra lại API key trong cài đặt extension.";
}

chrome.contextMenus.create({
  id: "answerQuestion",
  title: "🤖 AI Answer - Solve Quiz",
  contexts: ["selection"]
}, () => {
  if (chrome.runtime.lastError) {
    console.error("Context menu error:", chrome.runtime.lastError);
  }
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "answerQuestion" && info.selectionText) {
    const question = info.selectionText.trim();
    console.log("Question selected:", question);

    chrome.tabs.sendMessage(tab.id, {
      type: "showAnswer",
      question: question,
      answer: "⏳ Đang tìm câu trả lời..."
    }, (response) => {
      if (chrome.runtime.lastError) {
        console.log("Content script not ready, retrying...");
        setTimeout(() => {
          chrome.tabs.sendMessage(tab.id, {
            type: "showAnswer",
            question: question,
            answer: "⏳ Đang tìm câu trả lời..."
          });
        }, 500);
      }
    });

    try {
      const answer = await getAnswer(question);
      console.log("Answer found:", answer);

      setTimeout(() => {
        chrome.tabs.sendMessage(tab.id, {
          type: "showAnswer",
          question: question,
          answer: answer
        });
      }, 100);
    } catch (e) {
      console.error("Error getting answer:", e);
      setTimeout(() => {
        chrome.tabs.sendMessage(tab.id, {
          type: "showAnswer",
          question: question,
          answer: "Lỗi: " + e.message
        });
      }, 100);
    }
  }
});

chrome.runtime.onInstalled.addListener(() => {
  console.log("AI Quiz Solver extension installed");
});