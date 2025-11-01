# AI Prompts Documentation

This document tracks all AI assistance used during the development of this anime search application. AI tools were used strategically to accelerate development while maintaining deep understanding of the codebase.

---

## Project Setup & Configuration

### Initial Project Structure
**Prompt:**
```
I'm building an anime search app with React, TypeScript, and Redux Toolkit. 
What's the recommended folder structure for organizing components, Redux slices, 
and utilities?
```
**Context:** Used to establish scalable project architecture  
**Files affected:** `src/` directory structure

## Redux Store Setup

### Redux Toolkit Configuration
**Prompt:**
```
Show me how to set up Redux Toolkit with TypeScript, including proper 
typing for useDispatch and useSelector hooks. I want full type safety.
```
**Context:** Setting up the store with proper TypeScript integration  
**Files affected:** `src/app/store.ts`, `src/app/hooks.ts`

### Anime Slice Design
**Prompt:**
```
I need a Redux slice for managing anime data with search results, favorites, 
and loading states. What's the best way to structure this with TypeScript 
interfaces and actions?
```
**Context:** Designing the core state management  
**Files affected:** `src/features/anime/animeSlice.ts`

---

## API Integration

### TypeScript Types from API
**Prompt:**
```
Generate TypeScript interfaces for this Jikan API anime response: 
[pasted sample JSON response from Jikan API v4]
Include nested types for images, titles, and aired data.
```
**Context:** Creating type-safe API response handling  
**Files affected:** `src/features/anime/types.ts`


## Component Development

### Card Component Architecture
**Prompt:**
```
I'm using shadcn/ui. Explain how the Card component works and how I should 
compose it with CardHeader, CardContent for an anime card display.
```
**Context:** Understanding shadcn/ui composition patterns  
**Files affected:** `src/components/AnimeCard.tsx`

### Skeleton Loading States
**Prompt:**
```
Generate a skeleton loading component that matches the structure of my 
AnimeCard (image, title, two lines of text, and a button area).
```
**Context:** Creating loading states for better UX  
**Files affected:** `src/components/AnimeCardSkeleton.tsx`



### React Router Setup
**Prompt:**
```
Show me how to set up React Router v6 with TypeScript for these routes:
- / (search page)
- /anime/:id (detail page)
- /favorites (favorites page)
Include proper type safety for route parameters.
```
**Context:** Setting up navigation  
**Files affected:** `src/App.tsx`


---

## Debugging & Problem Solving

### Redux DevTools Not Showing State
**Prompt:**
```
Redux DevTools shows "No store found". My store setup looks correct. 
What are common causes and how do I debug this?
```
**Context:** Troubleshooting Redux integration  
**Resolution:** Store wasn't properly provided in the component tree

### Infinite Re-render Loop
**Prompt:**
```
I have an infinite re-render loop in my search component. Here's the code: 
[pasted useEffect code]. What's causing this and how do I fix it?
```
**Context:** Debugging dependency array issues  
**Files affected:** `src/pages/SearchPage.tsx`