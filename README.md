# 📘 Playwright Course Automation

🚀 **End-to-End Automation Project using Playwright & TypeScript**  
This project automates user workflows on an online learning platform to validate course data, extract insights, and test enterprise features.

---

## 🔍 Project Objective

This automation suite focuses on:

- ✅ Identifying **Web Development courses**
- ✅ Filtering by **Beginner level** & **English language**
- ✅ Extracting course details
- ✅ Validating UI behavior and forms
- ✅ Demonstrating real-world automation scenarios

---

## ✨ Key Features

### 📚 1. Course Search & Extraction
- Searches for **Web Development courses**
- Applies filters:
  - Beginner level
  - English language
- Extracts:
  - ✅ Course Name  
  - ✅ Total Learning Hours  
  - ✅ Rating  
- Displays **Top 2 courses**

---

### 🌍 2. Language Learning Insights
- Navigates to language learning section
- Extracts:
  - ✅ Available languages
  - ✅ Levels (Beginner, Intermediate, Advanced)
  - ✅ Count of courses per category

---

### 🏢 3. Enterprise Form Validation
- Navigates to **"For Enterprise" → Courses for Campus**
- Fills out the **"Ready to Transform"** form
- Uses **invalid input (e.g., wrong email)**
- Captures:
  - ✅ Error messages
  - ✅ Validation behavior

---

## 🧠 Automation Concepts Covered

- ✔ Handling dynamic elements & filters  
- ✔ Multi-page navigation  
- ✔ Dropdown extraction & collections  
- ✔ Form handling & validation  
- ✔ Error message capturing  
- ✔ Scrolling & page interaction  

---

## 🛠️ Tech Stack

- **Playwright**
- **TypeScript**
- **Node.js**

---
## Problem Statement
Problem Statement : Identify Courses

Search and display all web development courses 
1. Should be for beginners level.
2. Courses offered in English language
3. Display first two courses with name, total learning hours and rating.
(Suggested Site: coursera.org however  you are free to choose any other legitimate  site)
Detailed Description: Hackath Ideas

1. Search for web development courses for Beginners level & English Language and extract the course names, total learning hours & rating for first 2 courses
2. Look for Language Learning; Extract all the languages and different levels with its total count & display them
3. In Home page, go to "For Enterprise"; Look into Courses for Campus under Product; Fill the  "Ready to transform" form with any one input invalid (example: email); Capture the error message & display
(Suggested Site: coursera.org however  you are free to choose any other legitimate  site)
Key Automation Scope

Handling different browser windows, search option
Extract multiple drop down list items & store in collections
Navigating back to home page
Filling form (in different objects in web page)
Capture warning message
Scrolling down in web page

## 📂 Project Structure

``new_hack/
├── pages/              # Page Object Model (POM)
├── tests/              # Test specifications
├── test-data/          # Test data files
├── playwright-report/  # Test reports
├── test-results/       # Execution results
├── .github/            # CI workflows
├── playwright.config.ts
├── package.json
├── .gitignore
-----------------------------------------------------
```bash
git clone https://github.com/Nandan206/playwright-course-automation.git
cd playwright-course-automation
npm install
npx playwright install
npx playwright test
npx playwright show-report
