---
layout: Post
title: How I Build RAG Pipelines That Hold Up in Production
description: A practical walkthrough of retrieval-augmented generation — chunking, embeddings, hybrid search, re-ranking, citation and evaluation — from an engineer who ships them for a living.
date: '2025-11-02'
tags:
  - RAG
  - AI
  - Embeddings
seo:
  title: RAG Pipeline Development — Retrieval-Augmented Generation for Production Apps
  description: How I design and build retrieval-augmented generation systems — chunking strategy, embedding models, hybrid search, re-ranking, citations and evals — that survive real users.
attributes:
  - label: Topic
    value: RAG Architecture
  - label: Stack
    value: pgvector, OpenAI, FastAPI
  - label: Reading Time
    value: ~8 minutes
  - label: Contact
    value: alinaqi2000@gmail.com
---

RAG is one of those things that takes a weekend to demo and months to get right. The demo version — embed some documents, stuff the top-k chunks into a prompt — works great until real users show up with real questions. Then you find out your chunking split every table in half, the retriever returns the same FAQ for everything, and the model confidently cites a paragraph that doesn't say what it claims.

This is how I build them now, after getting burned enough times to have opinions.

## Chunking is 80% of the outcome

People obsess over embedding models and vector databases, but in my experience the chunking strategy decides whether the pipeline works at all. A few rules I actually follow:

- **Respect structure.** Split on headings, sections, and natural document boundaries first. Fixed-size chunking is a fallback, not a default. A 512-token chunk that cuts a sentence in half is worse than an 800-token chunk that ends at a paragraph.
- **Small enough to be specific, big enough to make sense.** Somewhere in the 300–600 token range works for most prose. But a chunk also needs enough context to stand alone — I prepend the document title and section heading to each chunk before embedding. It's a cheap trick and it noticeably improves retrieval.
- **Overlap is overrated.** Everyone defaults to 10–20% overlap. It helps at the margins, but if you need heavy overlap for the pipeline to work, your chunks are too small to begin with.

## Hybrid search beats pure vector search

Embeddings are great at semantic similarity and terrible at exact-match things: product SKUs, error codes, proper nouns, version numbers. Users search for all of those. So I almost always end up with hybrid retrieval — dense vectors plus good old BM25/keyword search, merged with reciprocal rank fusion. Postgres makes this easy: pgvector for the dense side, a tsvector column for the keyword side, one query. No extra infrastructure.

## Re-ranking is the cheapest quality win

Retrieve wide (top 30–50), then re-rank down to the 5–8 chunks that actually go in the prompt. A cross-encoder or Cohere's rerank endpoint costs a fraction of a cent per query and routinely doubles the quality of what the model sees. Nothing else you can add to a naive pipeline pays off this well — not switching embedding models, not a fancier vector database.

## Citations or it didn't happen

If the user can't verify the answer, they'll stop trusting the feature after the first mistake. Every answer gets source references: which document, which section, ideally a link that scrolls to the passage. I structure the prompt so the model has to quote the chunk it's relying on — it keeps hallucination down and makes the citations real instead of decorative.

## Evals before prompts

Before I write a single line of prompt engineering, I collect 30–50 real questions the system should answer, with the expected answer or source document noted. Then every change — chunking, embedding model, prompt, re-ranker — gets measured against that set. Sometimes it's a spreadsheet and manual scoring, sometimes RAGAS or promptfoo, doesn't matter. What matters is that "it feels better" is not a measurement.

The questions people actually ask are never the ones you predicted, so the eval set is a living thing. Every time a user reports a bad answer, that question goes in.

## The boring parts that break everything

- **Ingestion is a pipeline, not a script.** Documents change. You need incremental updates, deduplication, deletion propagation — otherwise the index slowly fills with stale copies of things.
- **Latency budget.** Users tolerate about two seconds. Embedding lookup is fast; the LLM call isn't. Streaming the response, running retrieval in parallel with the first tokens, and caching frequent queries is how you stay inside the budget.
- **Cost visibility.** Log token counts per request from day one. I've seen pipelines where 90% of the cost came from one needlessly enormous system prompt nobody had looked at in months.

## What this looks like in practice

A typical build for an early-stage product: FastAPI or Node service, Postgres with pgvector, OpenAI or Cohere embeddings, a rerank step, streaming responses through to a React front-end, and an eval harness in CI. Nothing exotic — and that's the point. The exotic version is what you migrate to when you have the traffic to justify it, and most products never need to.

If you're building something in this space and want a second pair of hands — or a first pair — email me at [alinaqi2000@gmail.com](mailto:alinaqi2000@gmail.com). You can also read my notes on [vector databases](/ai-engineering/vector-databases), [LLM application development](/ai-engineering/llm-applications), and [AI coding agents in production](/ai-engineering/ai-agents-in-production), or see [the rest of my work](/projects).
