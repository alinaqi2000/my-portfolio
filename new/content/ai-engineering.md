---
layout: Post
title: AI Engineering — Building Products on Top of LLMs
description: I help startups ship AI-powered products — RAG pipelines, vector search, LLM features and agents — with the same pragmatism I've applied to web and mobile development for 8+ years.
date: '2025-11-01'
tags:
  - AI
  - LLM
  - RAG
seo:
  title: AI Engineer for Startups — RAG, Vector Databases & LLM Applications
  description: Ali Naqi Al-Musawi — full-stack engineer building AI-powered products. RAG pipelines, vector databases (pgvector, Pinecone, Qdrant), LLM features and agents for early-stage companies.
attributes:
  - label: Focus
    value: Applied AI / LLMs
  - label: Stack
    value: Python, FastAPI, Node, Laravel
  - label: Engagement
    value: Full-time or contract
  - label: Contact
    value: alinaqi2000@gmail.com
---

I've spent the better part of a decade building web and mobile software — Laravel backends, React front-ends, Flutter apps, the usual. A few years ago I started pulling LLMs into that work, and honestly, it's now the part of the job I enjoy most. Not the hype side of it. The plumbing side: retrieval pipelines that don't fall over, search that actually finds the thing, features that save someone twenty minutes a day.

If you're a founder trying to figure out where AI fits in your product — or you already know and need someone to build it — this page is a quick tour of how I work. The short version: I treat LLM features like any other production system. Measured, tested, boring where it counts.

## What I actually build

**Retrieval-augmented generation (RAG)** is the bread and butter. Your documents, your product's data, chunked and embedded properly, retrieved reliably, cited back to the user so they can check the source. I've written more about [how I build RAG pipelines](/ai-engineering/rag-pipelines) if you want the details.

**Vector search and databases.** Sometimes you don't need the LLM at all — you just need search that understands meaning. Picking the right vector store matters more than people think, and pgvector gets you further than most vendors want you to believe. [My notes on vector databases](/ai-engineering/vector-databases) go into the trade-offs.

**LLM-powered product features.** Structured extraction, classification, drafting, summarization, agents that use your tools. The unglamorous version of "AI" that users actually love. [How I approach LLM application development](/ai-engineering/llm-applications) covers patterns I keep reusing.

## How I work with early-stage teams

Most founding teams don't need a research scientist. They need someone who can ship. That means:

- **Boring infrastructure first.** Postgres before a specialized vector database, one model provider before an abstraction layer over five of them, a spreadsheet of eval cases before an eval framework. You can always complicate things later.
- **Evals from week one.** If you can't measure whether the pipeline is getting better or worse, you're just changing random things and squinting at the output. I write test cases before I write prompts.
- **Cost is a feature.** A RAG pipeline that costs $0.04 per query is a different product than one that costs $0.004. Caching, smaller models for easy steps, and aggressive trimming of context usually buy you an order of magnitude.
- **I ship the whole feature**, not just the model part. The streaming UI, the retry logic, the fallback when the API times out, the analytics events. That's where most AI features die in production — not in the prompt.

## The honest bit

I'm not going to tell you I've trained foundation models or published papers. What I bring is eight years of getting production software out the door — APIs, databases, queues, deployments — plus the last few years deep in the LLM toolchain: embeddings, retrieval, agents, structured output, evals. In my experience that combination is what most startups actually need, because the AI part is rarely the hard part. The hard part is everything around it.

If that sounds like what you're looking for, email me at [alinaqi2000@gmail.com](mailto:alinaqi2000@gmail.com). I read everything personally and I'm quick to reply.
