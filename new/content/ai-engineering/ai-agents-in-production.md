---
layout: Post
title: "How I Ship With Claude Code, Cursor, Codex and Devin"
description: "AI coding agents are part of my daily workflow on production-grade platforms. Here is what works, what doesn't and why experience still matters."
date: '2026-12-09'
tags:
  - AI Agents
  - Claude Code
  - Cursor
  - Devin
seo:
  title: "AI Coding Agents in Production"
  description: "How I use AI coding agents like Claude Code, Cursor, Codex and Devin to build and run production-grade platforms faster, without letting quality slip."
attributes:
  - label: Topic
    value: Agentic development
  - label: Tools
    value: Claude Code, Cursor, Codex, Devin
  - label: Reading Time
    value: ~2 minutes
  - label: Contact
    value: alinaqi2000@gmail.com
---

AI coding agents are part of how I work every single day. Claude Code, Cursor, Codex and Devin each have a place in my workflow, and I use them on production-grade platforms with real users, not just side projects.

The result is simple: I ship like a small team while keeping the same quality bar.

## The right agent for the job

- **Claude Code** is my daily driver for big changes. It understands large codebases and respects the conventions it finds.
- **Cursor** keeps me in the flow when I know what I want and need it done fast inside the editor.
- **Codex** is great for well-scoped tasks. A clear issue goes in, a pull request comes out, then it gets a proper review.
- **Devin** takes on long, multi-step chores like migrations and repo-wide refactors, and works through them on its own.

I don't force everything through one tool. Matching the agent harness to the task is half the skill.

## The loop matters more than the tool

Agents are only as good as the process around them. Mine is simple:

1. **A clear brief.** Vague asks get vague code. A good spec gets a good result.
2. **Tests as the contract.** Tests fail without the change and pass with it, or the change doesn't ship.
3. **Small, reviewable diffs.** One task per change, easy to understand and easy to roll back.

## Experience is the safety net

Agents are fast and confident, and sometimes wrong in ways that only show up under real traffic. A retry that creates duplicate records. A migration that locks a busy table. A dependency nobody needed. Catching those comes from years of building and running production systems, and that judgment is what makes agents safe to use at full speed.

## What it means for your team

Agent-written code goes through the same CI, review and deploy pipeline as everything else, and I own whatever ships. For an early-stage startup, that means one engineer covering ground that used to take several, from the API and AI layer to infrastructure and monitoring.

Building an AI-native team and want someone who already works this way? Email me at [alinaqi2000@gmail.com](mailto:alinaqi2000@gmail.com). Keep reading: [founding AI engineer for startups](/ai-engineering), [RAG pipelines that hold up](/ai-engineering/rag-pipelines) and [building LLM features that stick](/ai-engineering/llm-applications).
