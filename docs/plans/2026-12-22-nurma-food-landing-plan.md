# Landing Page Nurma Food Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page responsive mobile-first restaurant landing page for Nurma Food (Nasi Goreng, Bekasi) using React (Vite) + Tailwind CSS, strictly following DESIGN.md tokens and featuring WhatsApp integration.

**Architecture:** Component-based React single-page layout with structured data in JSON, styled with custom Tailwind design tokens matching DESIGN.md.

**Tech Stack:** React, Vite, Tailwind CSS, Lucide React (for icons).

**Spec:** `docs/PRD.md`

## Global Constraints
- Target mobile-first (360px to 1440px without horizontal scroll).
- Contrast ratio minimum 4.5:1 for all text.
- WhatsApp message pre-filled on CTA clicks (`0896xxxx`).
- No fabricated reviews or real customer data; use labeled placeholders.

## Review Focus
- Contrast of orange buttons against background.
- Touch target sizes (minimum 48x48px on mobile).
- Mobile carousel/grid responsiveness for 4 Nasi Goreng menu cards.
- Sticky navbar behavior and keyboard accessibility (`:focus-visible`).
- WhatsApp URL encoding correctness.

---

### Task 1: Project Initialization & Data Setup

**Files:**
- Create: `src/data/menu.json`
- Create: `src/data/testimonials.json`
- Create: `src/data/news.json`

**Interfaces:**
- Consumes: None
- Produces: JSON data structures for menu items (Nasi Goreng Bebek, Kambing, Seafood, Sosis Bakso), testimonials, and news/promos (Senin & Jumat malam).

- [ ] **Step 1: Create `src/data/menu.json`**
- [ ] **Step 2: Create `src/data/testimonials.json`**
- [ ] **Step 3: Create `src/data/news.json`**
- [ ] **Step 4: Commit data files**

---

### Task 2: Component Implementation & Styling

**Files:**
- Create: `src/components/Navbar.jsx`
- Create: `src/components/Hero.jsx`
- Create: `src/components/PopularMenu.jsx`
- Create: `src/components/Features.jsx`
- Create: `src/components/Testimonials.jsx`
- Create: `src/components/CtaBanner.jsx`
- Create: `src/components/NewsPromo.jsx`
- Create: `src/components/Footer.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `src/data/*.json`
- Produces: Fully assembled React landing page.

- [ ] **Step 1: Implement Navbar component**
- [ ] **Step 2: Implement Hero component**
- [ ] **Step 3: Implement PopularMenu component with JSON data**
- [ ] **Step 4: Implement Features component**
- [ ] **Step 5: Implement Testimonials component**
- [ ] **Step 6: Implement CtaBanner component**
- [ ] **Step 7: Implement NewsPromo component**
- [ ] **Step 8: Implement Footer component**
- [ ] **Step 9: Assemble all components in `src/App.jsx`**
- [ ] **Step 10: Commit implementation**
