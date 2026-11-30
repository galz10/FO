<div align="center">
  <h1>Fo by Wajo</h1>
</div>

Fo is an executive assistant in development by WajoAI, designed to turn everyday requests into completed work. It combines AI-driven research, reasoning and planning with human judgment and real-world execution.

## Human + AI Workflows

Fo is designed around a simple workflow:

1. **Delegate** — describe the task or outcome you want.
2. **Plan** — AI breaks the request into actionable steps.
3. **Execute** — AI handles suitable digital tasks, with human involvement where needed.
4. **Review** — humans provide judgment, approval and quality control where required.

The existing self-hosted inference layer provides the technical foundation for this vision. Human task assignment, external actions and approval workflows require additional integrations and are not yet built-in capabilities of the inference proxy.

![Olla Single OpenAI](assets/diagrams/features.excalidraw.png)


## Key Infrastructure Features

- **🔄 Smart Load Balancing**: Priority-based routing with automatic failover and connection retry for uninterrupted agent inference
- **📌 Sticky Sessions**: KV-cache-aware affinity routing that preserves context across multi-step assistant and reasoning workflows
- **🔍 Smart Model Unification**: Per-provider unification + OpenAI-compatible cross-provider routing
- **⚡ Dual Proxy Engines**: Simple and high-performance proxy modes
- **🔗 Assistant Integrations**: OpenAI- and Anthropic-compatible APIs provide a foundation for connecting external AI agents and human-in-the-loop workflow systems
- **🎯 Advanced Filtering**: Profile and model filtering with glob patterns for precise control over inference workloads
- **💊 Health Monitoring**: Continuous endpoint health checks with circuit breakers and automatic recovery
- **🔁 Intelligent Retry**: Automatic retry on inference connection failures with immediate transparent endpoint failover
- **🔧 Self-Healing**: Automatic model discovery refresh when endpoints recover
- **📊 Request Tracking**: Detailed response headers and statistics for monitoring agent inference performance
- **⚡🔄 Anthropic Messages API**: Passthrough for backends with native support; automatic translation for others
- **🔐 Backend Authentication**: Outbound auth for local backends requiring API keys, bearer tokens, or basic auth
- **🛡️ Production Ready**: Rate limiting, request size limits, optional CORS, configurable proxy/server timeouts and graceful shutdown
- **⚡ High Performance**: Sub-millisecond endpoint selection with lock-free atomic stats, ideal for responsive assistant workflows
- **🎯 LLM-Optimised**: Streaming-first design with optimised timeouts for research, planning and long-running inference workloads
- **⚙️ Lightweight & Efficient**: Designed to be resource-efficient, running on less than 50MB RAM
- **📈 Admin Dashboard**: Read-only fleet overview embedded in the binary at `/internal/ui/`, on by default and loopback-only
## Architecture

Fo's infrastructure is designed around reliable model routing, context-aware inference, automatic failover and support for both OpenAI-compatible and Anthropic-compatible APIs. Multiple local or remote inference endpoints can be configured to support assistant workloads.

## Supported Backends

Olla proxies the following self-hosted inference backends. The **Anthropic API** column shows whether `/olla/anthropic/` requests are forwarded as-is (native passthrough) or translated from Anthropic format to OpenAI format on the fly.

| Backend | Docs | Anthropic API |
|---------|------|---------------|
| [Ollama](https://ollama.com) | [Integration](https://putrkobey.github.io/olla/integrations/backend/ollama/) | ⚡ Passthrough (v0.14.0+) |
| [LM Studio](https://lmstudio.ai/) | [Integration](https://putrkobey.github.io/olla/integrations/backend/lmstudio/) | ⚡ Passthrough (v0.4.1+) |
| [vLLM](https://github.com/vllm-project/vllm) | [Integration](https://putrkobey.github.io/olla/integrations/backend/vllm/) | ⚡ Passthrough (v0.11.1+) |
| [vLLM-MLX](https://github.com/waybarrios/vllm-mlx/) | [Integration](https://putrkobey.github.io/olla/integrations/backend/vllm-mlx/) | ⚡ Passthrough |
| [llama.cpp](https://github.com/ggerganov/llama.cpp) | [Integration](https://putrkobey.github.io/olla/integrations/backend/llamacpp/) | ⚡ Passthrough (b4847+) |
| [Docker Model Runner](https://docs.docker.com/ai/model-runner/) | [Integration](https://putrkobey.github.io/olla/integrations/backend/docker-model-runner/) | ⚡ Passthrough |
| [oMLX](https://github.com/jundot/omlx) | [Integration](https://putrkobey.github.io/olla/integrations/backend/omlx/) | ⚡ Passthrough (v0.4.2+) |
| [SGLang](https://github.com/sgl-project/sglang) | [Integration](https://putrkobey.github.io/olla/integrations/backend/sglang/) | ⚡ Passthrough (v0.5.9+) |
| [LMDeploy](https://github.com/InternLM/lmdeploy) | [Integration](https://putrkobey.github.io/olla/integrations/backend/lmdeploy/) | ⚡ Passthrough (v0.13.0+) |
| [Lemonade SDK](https://github.com/lemonade-sdk/lemonade) | [Integration](https://putrkobey.github.io/olla/integrations/backend/lemonade/) | 🔄 Translation |
| [LiteLLM](https://github.com/BerriAI/litellm) | [Integration](https://putrkobey.github.io/olla/integrations/backend/litellm/) | 🔄 Translation |
| OpenAI-compatible (generic) | [Integration](https://putrkobey.github.io/olla/integrations/overview/) | 🔄 Translation |
| [Text Embeddings Inference](https://github.com/huggingface/text-embeddings-inference) | [Integration](https://putrkobey.github.io/olla/integrations/backend/text-embeddings-inference/) | N/A (no chat or text generation) |

> **⚡ Passthrough**: Olla forwards Anthropic-format requests directly; the backend handles them natively, with no translation overhead. \
> **🔄 Translation**: Olla converts Anthropic ↔ OpenAI format automatically; any OpenAI-compatible backend works transparently.

LiteLLM is the recommended bridge when you need Olla to reach hosted cloud APIs (OpenAI, Anthropic, Bedrock, etc.). Learn more 
about how they compare [Olla vs LiteLLM](https://tensorfoundry.io/blog/olla-vs-litellm) and where each fits, where each wins etc.


## Platform Support

Olla runs on multiple platforms and architectures:

| Platform | AMD64 | ARM64 | Notes |
|----------|-------|-------|-------|
| Linux    | ✅ | ✅ | Full support including Raspberry Pi 4+ |
| macOS    | ✅ | ✅ | Intel and Apple Silicon (M1/M2/M3/M4) |
| Windows  | ✅ | ✅ | Windows 10/11 and Windows on ARM |
| Docker   | ✅ | ✅ | Multi-architecture images (amd64/arm64) |

## Licence and Attribution

The underlying inference infrastructure is WAJOAI, licensed under Apache 2.0. Retain the original copyright notices, licence and any applicable NOTICE file when redistributing modified code.
---

<div align="center">
  <strong>Fo by Wajo · WajoAI</strong>
  <p>AI capabilities. Human judgment. Real work.</p>
</div>
