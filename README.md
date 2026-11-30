<div align="center">
  <h1>Fo by Wajo</h1>
  <p><strong>An executive assistant that uses AI &amp; humans to get things done.</strong></p>
</div>

Fo is an executive assistant in development by WajoAI, designed to turn everyday requests into completed work. It combines AI-driven research, reasoning and planning with human judgment and real-world execution.

## Human + AI Workflows

Fo is designed around a simple workflow:

1. **Delegate** — describe the task or outcome you want.
2. **Plan** — AI breaks the request into actionable steps.
3. **Execute** — AI handles suitable digital tasks, with human involvement where needed.
4. **Review** — humans provide judgment, approval and quality control where required.

The existing self-hosted inference layer provides the technical foundation for this vision. Human task assignment, external actions and approval workflows require additional integrations and are not yet built-in capabilities of the inference proxy.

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

## Platform Support

The underlying inference layer supports Linux, macOS, Windows and Docker on AMD64 and ARM64 architectures.

## Getting Started

The inference layer runs as a standalone CLI application with a configuration file. Configure your model endpoints, start the service and verify endpoint health before connecting assistant workflows.

Project-specific installation and deployment instructions will be added once the WajoAI distribution is available.

## Contributing

Contributions to assistant orchestration, human-in-the-loop workflows, reliability and documentation are welcome.

## Licence and Attribution

The underlying inference infrastructure is based on [Olla](https://github.com/putrkobey/Olla), licensed under Apache 2.0. Retain the original copyright notices, licence and any applicable NOTICE file when redistributing modified code. See [LICENSE](LICENSE).

---

<div align="center">
  <strong>Fo by Wajo · WajoAI</strong>
  <p>AI capabilities. Human judgment. Real work.</p>
</div>
