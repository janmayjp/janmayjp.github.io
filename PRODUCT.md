# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Custom Jekyll theme written only for this site, hosted on GitHub Pages at janmayjp.github.io. Not a fork of al-folio: it keeps al-folio's core essence (an about-first homepage, light/dark toggle, a news feed, selected work, a CV page, social icons, and a footer that reads in the spirit of "Powered by Jekyll ... Hosted by GitHub Pages") but with its own visual language. User's words: "professional at the same time a cool one ... a custom new jekyll theme only for me."

## Users

Two audiences, weighted equally:
- Engineering hiring: recruiters and engineering leads for ML, LLM and AI engineering internships and roles, skimming in a minute or less between other candidates.
- Research: professors and lab leads judging him for research roles, who read more slowly and follow links to papers and code.

## Product Purpose

The personal profile of Janmay Panchal, an MCDS student at Carnegie Mellon (expected May 2028). It shows that he builds and ships real ML systems and also does serious research. It works when a visitor leaves knowing what he has built, the numbers behind it, and how to reach him.

## Positioning

He is not a researcher with a long list of papers. He is an engineer whose work shows up as production numbers (16M+ recommendations served to 750K+ users, 99.7% availability, ~7 ms p95) and as experimental rigor (100+ LLM experiments, 18.6K agent runs). The site leads with built systems and measured results, not with a publication list.

## Operating Context

Visitors arrive from a resume link, LinkedIn, an email signature or a GitHub profile, on a laptop or a phone. A recruiter skims. A researcher digs in and opens the linked repos and IEEE papers.

## Capabilities and Constraints

- Static Jekyll site on GitHub Pages: no server code, and only plugins that GitHub Pages supports (or a GitHub Actions build).
- Content is edited by hand in Markdown/YAML: projects, experience, news and publications live in `_data` or collections so updates stay easy.
- Public contact: CMU email (obfuscated), LinkedIn, GitHub. Never the phone number.
- Pages: about/home, projects, cv (with a downloadable PDF of the resume), plus a news feed.

## Evidence on Hand

Source: `../BCGX/Janmay_Panchal_Resume_BCGX.docx` (latest resume, December 2026).
- Education: CMU MCDS, in the Language Technologies Institute (LTI), linked to https://www.lti.cs.cmu.edu/ as eeelisa.github.io does (expected May 2028); PDEU B.Tech Computer Engineering (May 2026). GPA is never shown on the site (user decision).
- Experience: IIT Gandhinagar Research Intern, Jan to Jul 2026 (RL for in-context learning in LLMs; up to +33% few-shot accuracy under label corruption; 9 LLMs, 5 datasets, 100+ experiments; beat random selection by 11.9 pts). IIT Gandhinagar 5G Use Case Lab, May to Jul 2025 (LSTM/1D-CNN railway maintenance; 76%/75% accuracy, F1 0.83; 6,500 synthetic samples). Arth Infosoft, Feb to May 2024 (DentAIguide full-stack platform).
- Projects: Movie Recommendation System (Sep to Dec 2026); CausalTrace (Oct to Dec 2026, repo github.com/surya-ravindra06/causaltrace-code); HR Policy RAG Agent (Jan to Apr 2026, repo github.com/janmayjp/HR-Policy-RAG-Agent).
- Publications: 2 IEEE papers from 2025 (ICICN: IoV attack detection, ieeexplore 11233614; WCONF: traffic speed prediction, ieeexplore 11430410).
- Skills list as in the resume.
- Missing: profile photo (user will supply one; use a placeholder until then), news items (draft them only from resume facts, and the user confirms them), and live demos or screenshots of projects (none exist, so don't invent them).

## Product Principles

1. Evidence first: every claim is backed by a number, a repo or a paper from the resume.
2. Fast skim, deep dig: a recruiter gets the picture in 30 seconds, and a researcher finds detail one click away.
3. Engineering and research carry equal weight. Neither is hidden.
4. Easy to keep current: adding a project or a news item means editing one file.
5. Professional but with personality: it should feel like his own site, not a template.

## Accessibility & Inclusion

WCAG AA contrast in both light and dark themes, keyboard navigable, and respects reduced motion.
