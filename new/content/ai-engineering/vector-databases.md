---
layout: Post
title: "pgvector, Pinecone or Qdrant?"
description: "Picking a vector database is simpler than the marketing makes it look. Here is how I choose one for semantic search and RAG."
date: '2026-12-09'
tags:
  - Vector Databases
  - pgvector
  - Semantic Search
seo:
  title: "pgvector vs Pinecone vs Qdrant"
  description: "A practical guide to choosing a vector database for semantic search and RAG. When pgvector is enough, and when Pinecone, Qdrant or Weaviate make more sense."
attributes:
  - label: Topic
    value: Vector search
  - label: Tools
    value: pgvector, Pinecone, Qdrant, Weaviate
  - label: Reading Time
    value: ~2 minutes
  - label: Contact
    value: alinaqi2000@gmail.com
---

Founders ask me this all the time: which vector database should we use? My answer usually surprises them. Start with the database you already have.

## Start with pgvector

If your product runs on Postgres, pgvector will carry you a long way. Vectors live right next to the rest of your data, so filtering by user, team or permissions is a single query. One database to run, back up and secure. For most startups, that's plenty of room to grow.

## When you need something dedicated

- **Qdrant.** Open source, fast, with excellent filtering. My pick when you've outgrown Postgres and want full control.
- **Pinecone.** Fully managed and hands-off. Great for small teams who'd rather not run infrastructure.
- **Weaviate.** Hybrid search and multi-tenancy built in. A strong fit when you need exactly those features.
- **Elasticsearch or OpenSearch.** Already running one? Try its vector support before adding another system.

## The quick decision

1. On Postgres with a typical dataset? **pgvector.**
2. Want zero operations work? **Pinecone.**
3. Outgrowing Postgres and happy to self-host? **Qdrant.**
4. Need hybrid search and multi-tenancy out of the box? **Weaviate.**

## What matters more than the database

Teams lose weeks comparing databases and barely think about the things that actually decide search quality:

- **The embedding model.** It moves quality more than any database ever will.
- **Index tuning.** Default settings are rarely right for your data.
- **Fresh embeddings.** Stale vectors quietly make search worse over time.
- **Measuring recall.** A small set of test queries catches problems before users do.

Choosing the stack for a new AI product, or outgrowing the one you have? Email me at [alinaqi2000@gmail.com](mailto:alinaqi2000@gmail.com). Keep reading: [RAG pipelines that hold up](/ai-engineering/rag-pipelines) and [founding AI engineer for startups](/ai-engineering).
