---
layout: Post
title: AI Coding Agents in Production — What Actually Works
description: Lessons from daily-driving Claude Code, Codex, Devin and Cursor on real production systems — how I use agent harnesses to ship faster without letting quality slip.
date: '2025-11-05'
tags:
  - AI Agents
  - Claude Code
  - Devin
  - Cursor
seo:
  title: AI Coding Agents in Production — Claude Code, Codex, Devin & Cursor Experience
  description: Hands-on experience running AI coding agents — Claude Code, OpenAI Codex, Devin, Cursor — against production-grade platforms. What works, what breaks, and how I keep quality high.
attributes:
  - label: Topic
    value: Agentic Workflows
  - label: Tools
    value: Claude Code, Codex, Devin, Cursor
  - label: Reading Time
    value: ~7 minutes
  - label: Contact
    value: alinaqi2000@gmail.com
---

I write code with AI agents every single day. Not as a novelty — as the default way I work. Claude Code for the big refactors and multi-file features, Cursor when I'm in the editor flow, Codex and Devin for tasks I can hand off entirely and review later. I've run them against production codebases — real systems with real users, real downtime costs, real money flowing through them.

That last part matters. There's a big difference between making an agent produce a flashy demo and trusting one inside a platform that pays someone's bills. This is what I've settled on after a couple of years of doing it daily.

## The harness matters less than the loop around it

People argue about which agent is best the way they used to argue about editors. Honestly, the differences between Claude Code, Codex, Devin and Cursor are smaller than the difference between a good operator and a careless one. What determines the outcome is the loop you build around the agent:

1. **A spec worth reading.** "Fix the bug" gets you a guess. "The webhook handler drops events when the payload exceeds 64KB — reproduce it, find why, fix it, add a regression test" gets you a fix. The single biggest multiplier on agent output is the quality of the brief, and writing good briefs is a skill you only build by doing it.
2. **Tests as the contract.** I don't review agent-written code line by line anymore — I review the tests it wrote, then check that they actually fail without the fix and pass with it. An agent that can't run your test suite is an agent you can't trust, so every repo I work in gets its test setup documented for the agent first.
3. **Small verifiable chunks.** One agent session, one coherent change. The failure mode of every harness is the same: let it run too long across too many files and you get a diff nobody — including the agent — fully understands.

## What each tool is actually good at

My honest, current opinion — the tools move fast, so this ages, but the shape of it has been stable for a while:

**Claude Code** is my daily driver. Strongest reasoning about large existing codebases, best at respecting conventions it finds in the repo, and the terminal-native workflow fits how I already work. When a task involves understanding five files before touching one, this is what I reach for.

**Cursor** wins for in-the-flow editing — you're already in the file, you know roughly what you want, you need the agent to fill in or rework a region fast. Its tab-completion style assistance is still the least intrusive way to write code with AI.

**Codex** is what I use for well-scoped tickets — the kind of task you'd write a good GitHub issue for. Point it at the repo, give it the issue, let it open a PR, review like you would a junior colleague's work.

**Devin** is the closest thing to handing work to a remote contractor. I use it for multi-step chores that would eat an afternoon — dependency migrations, repetitive refactors across a monorepo, "update all these call sites and fix whatever breaks." It's not fast, but it works unattended, which is the point.

The mistake is picking one and forcing everything through it. The skill is matching the harness to the shape of the task.

## Where production experience changes everything

Here's the part that doesn't show up in demos: agents are confident, fast, and occasionally wrong in ways that only hurt later. Some real examples from my own work:

- An agent "fixed" a race condition by adding a retry loop — which turned a rare failure into a guaranteed duplicate-charge under load. Caught in review because I've been paged for exactly that bug before.
- Another generated a perfectly reasonable database migration — that would have locked a hot table for minutes. You only know to look for that if you've run migrations against production traffic.
- Agents love adding dependencies. Every one they add is supply-chain surface area and deploy weight you're signing up for. Production experience teaches you to treat every new dependency as a small liability.

This is why I think the "agents replace engineers" framing misses the point. What agents actually replace is the typing. The judgment — what to build, what to refuse, what looks right but will hurt you at scale — is still the job, and it comes entirely from having operated production systems. Eight years of keeping platforms alive is what makes me effective with these tools, not despite them.

## How this shows up in my work

Practically speaking, working with me looks like this: agent-generated code goes through the same CI, the same review bar, and the same deployment pipeline as human-written code — because it is. I maintain the repo-level documentation agents need (architecture notes, test commands, conventions), I write the briefs, I review with production scars in mind, and I own whatever ships. The velocity gain is real — I genuinely ship two to three times what I used to — but the accountability model doesn't change.

It also means I can build and manage production-grade platforms end to end at a pace that used to require a small team: the API, the pipelines, the infra, the monitoring, the lot. For an early-stage company, that kind of output multiplication is the entire point.

If you're building with these tools — or want someone who already knows where the bodies are buried — email me at [alinaqi2000@gmail.com](mailto:alinaqi2000@gmail.com). Related reading: [my AI engineering overview](/ai-engineering), [RAG pipelines](/ai-engineering/rag-pipelines), and [LLM application development](/ai-engineering/llm-applications).
