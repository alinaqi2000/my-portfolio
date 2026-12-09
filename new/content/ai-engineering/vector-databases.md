---
layout: Post
title: Vector Databases — What I Actually Reach For and When
description: pgvector vs Pinecone vs Qdrant vs Weaviate — a pragmatic engineer's guide to picking a vector store for semantic search and RAG without overbuilding your infrastructure.
date: '2025-11-03'
tags:
  - Vector Databases
  - AI
  - pgvector
seo:
  title: Vector Database Consulting — pgvector, Pinecone, Qdrant for AI Search
  description: Honest guidance on vector databases for semantic search and RAG — when Postgres with pgvector is enough, when you actually need Pinecone or Qdrant, and how to avoid overbuilding.
attributes:
  - label: Topic
    value: Vector Search
  - label: Tools
    value: pgvector, Qdrant, Pinecone
  - label: Reading Time
    value: ~6 minutes
  - label: Contact
    value: alinaqi2000@gmail.com
---

Every few months someone asks me whether they should use Pinecone, Weaviate, Qdrant, Milvus, or "just" Postgres with pgvector. The question usually comes with an assumption baked in: that a serious AI product needs a serious, dedicated vector database. Sometimes it does. Most of the time it doesn't — at least not yet.

Here's how I actually make the call.

## Start with pgvector. No, really.

If your product already runs on Postgres — and most web apps do — pgvector gets you embarrassingly far. Vector similarity as just another index on just another table means:

- One database to backup, monitor, secure, and reason about
- You can JOIN vectors with everything else — filter by tenant, by date, by permissions, in the same query, without stitching results together in application code
- Your team already knows how to operate it

The metadata filtering point is underrated. In real products, retrieval is never "search all vectors." It's "search this customer's documents, of this type, that this user is allowed to see." Doing that in one SQL query instead of pre-filtering IDs or bolting on namespaces is a genuine simplification.

Roughly speaking, pgvector is comfortable up to a few million vectors per index. That covers the overwhelming majority of startup use cases — a knowledge base, a support copilot, document search. If you're embedding the entire internet, different story. You probably aren't.

## When the dedicated databases earn their keep

**Qdrant** is my first stop when pgvector starts creaking. It's open source, you can self-host it in Docker in ten minutes, the filtering is genuinely good, and the HNSW implementation is fast. If you outgrow it, it clusters. It's the one I'd pick if I had to run my own.

**Pinecone** is the answer when nobody on the team wants to operate anything. It just works, it scales without you thinking about it, and you pay for the privilege. For a tiny team moving fast with some funding, that trade often makes sense. The cost curve does get uncomfortable at scale, so it's worth revisiting once you're bigger.

**Weaviate** is the most feature-complete of the bunch — hybrid search built in, vectorization modules, multi-tenancy done properly. Also the heaviest to operate. I'd consider it when you know you need its specific features, not as a default.

**Milvus** — I rarely end up here. It's built for genuinely massive scale and GPU-accelerated indexing, and if you need that you already know. For everyone else it's operational weight you don't want.

Honorable mention: **OpenSearch / Elasticsearch with kNN**. If you already run Elastic for keyword search, adding dense vectors to it is worth a look before adopting anything new. Hybrid search in one system is a real advantage.

## The decision, compressed

1. Are you already on Postgres, under a few million vectors? **pgvector.** Done.
2. No dedicated ops capacity, want it fully managed? **Pinecone.**
3. Happy to self-host, want control and speed? **Qdrant.**
4. Already deep in Elasticsearch? **Use its kNN.**
5. Hundreds of millions of vectors, GPU indexing, a team to run it? Fine — **Milvus**, and I'm mildly jealous.

## What matters more than the database

Teams burn weeks comparing vector databases and zero time on the things that actually determine whether search works:

- **Embedding model choice.** text-embedding-3-large, a Cohere model, or an open model like bge or E5 — this decision moves retrieval quality more than any database ever will. And you can change it later; re-embedding a few million documents is an afternoon job.
- **Index parameters.** HNSW's ef_search and m values are accuracy/latency trade-offs, and the defaults are rarely right for your shape of data.
- **Drift.** Documents change, embeddings go stale, and nobody notices because the system keeps returning *something*. Log zero-result and low-score queries; they tell you when the index is rotting.
- **Recall measurement.** Keep a small set of queries with known correct documents and measure recall@k against it in CI. Five minutes of setup, catches regressions forever.

If you're at the point of making this decision for your product and want a hand — picking, migrating, or just sanity-checking the architecture — email me at [alinaqi2000@gmail.com](mailto:alinaqi2000@gmail.com). Related reading: [how I build RAG pipelines](/ai-engineering/rag-pipelines), [AI coding agents in production](/ai-engineering/ai-agents-in-production), and [my broader AI engineering work](/ai-engineering).
