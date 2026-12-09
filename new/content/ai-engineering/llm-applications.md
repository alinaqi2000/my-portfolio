---
layout: Post
title: Shipping LLM Features Users Actually Keep Using
description: Patterns I keep reusing in LLM-powered product development — structured output, agents with real tools, streaming UX, model routing, and the eval discipline that makes it all survive production.
date: '2025-11-04'
tags:
  - LLM
  - AI
  - Product Engineering
seo:
  title: LLM Application Development — AI Features for SaaS & Startup Products
  description: How I design and ship LLM-powered features — structured extraction, classification, agents, copilots — with structured output, streaming UX, model routing and real evals.
attributes:
  - label: Topic
    value: LLM Product Dev
  - label: Stack
    value: OpenAI, Anthropic, AI SDK
  - label: Reading Time
    value: ~7 minutes
  - label: Contact
    value: alinaqi2000@gmail.com
---

There's a version of every LLM feature that wows in the demo and gets quietly turned off three months later. Usually it dies the same way: flaky output format, unpredictable latency, nobody can tell if it's helping or annoying users, and the cost report raises eyebrows in the monthly review.

The features that survive share a few boring traits. These are the patterns I keep coming back to when I build them.

## Structured output is non-negotiable

If your feature parses the model's response with regex or `split()`, it's already broken — you just haven't hit the input that breaks it yet. Use JSON mode, function calling, or schema-constrained output from the start. Every serious provider supports it now. Then validate the result against the schema in code and treat a validation failure like any other error: retry once, then degrade gracefully.

This one change moves LLM features from "cool demo" to "something you can build a UI on top of." The moment output is typed data, you can render it properly, store it, diff it, test it.

## Small models for small jobs

Not every step needs the flagship model. Classification, routing, extraction, yes/no decisions — a cheap fast model handles these at a tenth of the cost and a third of the latency. My default architecture for anything non-trivial is a pipeline of small focused calls feeding one expensive call, not one giant prompt that does everything. It's cheaper, faster, easier to debug, and — this part surprises people — usually *more* accurate, because each prompt has one job instead of five.

## Streaming is a UX feature, not a nice-to-have

Users judge LLM features on perceived latency, and perceived latency is dominated by time-to-first-token, not total time. Streaming the response, rendering partial structured output as it arrives, and showing honest progress ("reading 3 documents…") makes a 6-second operation feel like a 1-second one. It's also just good manners — a frozen spinner while the model thinks is how features get closed.

## Agents: fewer tools, sharper boundaries

The agent hype cycle produced a lot of demos where the model has twenty tools and picks the wrong one in interesting ways. What works in production is narrower: a handful of well-described tools, strict input validation, hard limits on iterations, and a human in the loop for anything irreversible. An agent that can read anything but write nothing, then proposes changes for approval, covers most real use cases — and users trust it because they stay in control.

Also: log every tool call. When an agent does something weird in production — and it will — a trace of the reasoning is the difference between a ten-minute fix and a week of guessing.

## The fallback path is part of the feature

Providers go down. Rate limits hit. Context windows overflow on the one customer with the giant document. Every LLM feature I ship has an answer to "what does the user see when this fails?" Sometimes it's a retry with a smaller model. Sometimes it's keyword search instead of semantic. Sometimes it's an honest "this is taking longer than usual" with a link to do it manually. The worst possible answer is a spinner forever, and that's the default if you don't design for failure on purpose.

## Measure whether it's working, not whether it errors

Error rates are easy. The question that matters is whether users are getting value. I instrument the basics from day one: acceptance rate (did they keep the drafted text?), follow-up rate (did they have to re-ask?), time saved where it's measurable, and thumbs-down feedback with a comment box. Those numbers tell you which prompts to fix and — just as often — which features to kill. Killing a mediocre AI feature is a perfectly good outcome; a bad one costs you more trust than not having it.

## Where I fit in

I build this layer end to end: the API design, the prompt and pipeline work, the streaming front-end, the eval harness, the cost dashboard. Usually in Python/FastAPI or Node on the backend, React up front, and whatever model provider fits the job — OpenAI, Anthropic, or an open model through something like LiteLLM when self-hosting makes sense.

If you've got an AI feature in mind — or one in production that's misbehaving — email me at [alinaqi2000@gmail.com](mailto:alinaqi2000@gmail.com). Also see: [how I build RAG pipelines](/ai-engineering/rag-pipelines), [vector database notes](/ai-engineering/vector-databases), [AI coding agents in production](/ai-engineering/ai-agents-in-production), and [my AI engineering overview](/ai-engineering).
