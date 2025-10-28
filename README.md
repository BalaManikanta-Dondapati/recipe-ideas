# 🍳 Recipe Ideas – AI-Powered Cooking Assistant

A React + Vite web app that lets users search recipes by ingredient using **TheMealDB API**, view full recipe details, and see **LLM-generated cooking insights** (created using ChatGPT).

---

## 🚀 Features

- 🔍 Search meals by ingredient (via TheMealDB API)  
- 📋 View ingredients, instructions & YouTube video  
- 🤖 **AI Cooking Insights** (summary, tips, substitutions, and why-you’ll-like-it)  
- 💡 Clean UI built with Tailwind CSS  
- ⚙️ Dynamic fallback when AI data not yet added  

---

## 🧠 How LLMs Were Used

ChatGPT (GPT-5) was used to generate structured cooking information for selected recipes.  
Each recipe prompt followed this format:

You are a friendly cooking assistant.  
Given the recipe data below, provide:
1️⃣ A 2-line friendly recipe summary.  
2️⃣ 3 quick cooking tips (short bullet points).  
3️⃣ Up to 3 ingredient substitutions (format: ingredient → substitute).  
4️⃣ One-liner "why you'll like it".

DATA:
Title: <exact recipe name>  
Ingredients: <list the ingredients you see from TheMealDB page or your app>  
Instructions: <short version of the recipe steps shown in your app>



### Example Recipes with AI Insights
| Recipe | Source Ingredient | LLM Used |
|--------|------------------|----------|
| Chicken Handi | chicken | ChatGPT |
| Kedgeree | rice | ChatGPT |
| Ratatouille | tomato | ChatGPT |

These responses were parsed and stored in [`src/data/aiData.js`](src/data/aiData.js) for dynamic display inside the modal component.

---

## 🧩 Tech Stack

- **Frontend:** React + Vite  
- **Styling:** Tailwind CSS  
- **API:** TheMealDB  
- **AI Integration:** Manual LLM (ChatGPT GPT-5) prompts  

---

## 🧰 Setup & Run

```bash
npm install
npm run dev


Open your browser at http://localhost:5173

src/
 ┣ components/
 ┃ ┗ RecipeModal.jsx
 ┣ data/
 ┃ ┗ aiData.js
 ┣ utils/
 ┃ ┗ api.js
 ┗ App.jsx


Demo Video Link:
https://drive.google.com/drive/folders/1GQ60TaZUP0b0H0RU2KVymQc9PYshG0lx?usp=sharing