# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## General Principles
- Keep code and UI minimal and clean.
- Think about deployment options while working.
- Follow any instructions with strict fidelity and ask for clarification if appropriate.

## Background

This project was given to me as part of an AI Engineer Technical Assessment. I am explicitly expected to use AI to write my code.

Objective: Evaluate my ability to design, build, and deliver an AI-powered tool that
involves web scraping, component detection, and functional delivery. Also evaluate my ability to use AI to quickly build and deploy code.

## Requirements

My task is to build a small application that demonstrates my ability to:
- Scrape and analyze website markup.
- Identify authentication components in web pages.
- Handle input dynamically and return structured results.
- Use AI coding tools to quickly write and iterate code

Requirements
1. Web Scraper:
    - Search the HTML to locate the Username and Password authentication section (e.g., `<input type="password">`, `<form>` tags, login divs, etc.).

2. Dynamic Input Functionality:
    - My solution should allow users to input any website URL (UI).
    - When provided with a URL, the program should return the scraped
authentication component (or state that none was found).

3. Output:
    - The output should display or return the HTML snippet that contains the
login form or related authentication component.

4. Deployment:
    - Deploy my application on a free hosting platform like Vercel, Heroku, or GitHub Pages.
    - This will allow my interviewers to interact with the application directly.

# Tools

App will be written with Node.js for the backend and React.js for the frontend. All package management will be done using npm. The scraping will be done using the puppeteer library. For the deployment, give me suggestions as to a cheap and quick deployment option so I can select one.
