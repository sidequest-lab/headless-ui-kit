# Headless UI Components & Theming Demo

This repository demonstrates the design and usage of a headless UI component library and a consumer application that applies its own styling and theming without modifying the library source.

The goal of this project is to showcase architecture, contracts, accessibility, and long-term maintainability, not visual design or framework preferences.

## Overview

The project is structured as a monorepo using Turborepo and Bun:

- A headless UI library built with React + TypeScript
- A Next.js demo app that consumes the library and applies styling using Tailwind CSS
- Clear separation between behavior and presentation

The same components can be reused across multiple applications with different visual styles.

## Repository Structure

```bash
apps/
    web/ → Next.js demo application
packages/
    ui/ → Headless UI component library
```

`packages/ui`

- Pure React + TypeScript
- No CSS, no Tailwind, no visual decisions
- Exposes behavior, accessibility, and state only
- Can be built and published as a standalone package

`apps/web`

- Next.js application (App Router)
- Applies styling using Tailwind CSS
- Demonstrates component usage and theming
- Responsible for layout, spacing, colors, and branding

## Headless Design Principles

All components in the UI library follow the same rules:

- Define structure and behavior, not appearance
- Use semantic HTML and accessibility attributes
- Expose state via props and data-\* attributes
- Accept className for consumer-controlled styling
- No CSS or styling dependencies inside the library

This ensures components remain reusable, flexible, and safe to evolve over time.

## Components Included

### Button

- Disabled state
- Loading/busy state
- Keyboard accessible
- Exposes state for styling via data-\*

### Card

- Composable structure (Header, Body, Footer)
- Optional interactive usage
- No layout or spacing assumptions

### Input

- Label association
- Helper text
- Error state
- Proper aria-\* relationships

### Toast / Notification

- Context-based API
- Accessible live region
- Consumer-controlled rendering and styling
- No visual assumptions

## Styling & Theming

The UI library contains no styling.

All styling is handled by the consumer application:

- Tailwind CSS is used only in the Next.js app
- Layout, spacing, colors, and themes live entirely outside the library
- Components adapt visually without any library changes

This proves that the same components can support multiple brands or themes across projects.

## Running the Project

### Prerequisites

- Bun installed

### Install dependencies

From the repository root:

```bash
bun install
```

Run the development environment

```bash
bun run dev
```

Then open:

```bash
http://localhost:3000/
```

## Using the UI Library

The demo app consumes the UI library the same way an external project would:

```bash
import { Button, Card, Input } from "@repo/ui";
```

No deep imports, no access to internal files.
Only the public API defined by the library is available.

## Design Decisions

- Turborepo is used only for development and build orchestration
- The UI library is framework-agnostic and publishable
- The demo app proves reuse without modifying the library
- Styling is intentionally simple to keep focus on architecture
