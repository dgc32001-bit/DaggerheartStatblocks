# 📘 Daggerheart Stat Block Generator

**DaggerheartStatsBlocks** is a simple, accessible, and mobile-friendly web tool that helps GMs (Game Masters) create formatted Markdown stat blocks for **Adversaries** and **Environments** in [Daggerheart](https://daggerheart.com/). Designed for quick creation and easy integration with tools like **Obsidian**, this app generates clean, ready-to-copy markdown directly in the browser—no downloads or installations required.

---

## 🚀 Features

- ✍️ Generate **Adversary** and **Environment** stat blocks with all official formatting.
    
- 📄 Output is displayed directly on the page in Markdown format for copy-pasting into Obsidian or any Markdown-based app.
    
- 🌙 Fully responsive and **dark-mode friendly** UI.
    
- 🔁 Toggle between **Adversary** and **Environment** creation forms.
    
- 🔘 Includes a **Clear** button to reset all fields.
    
- 💾 Optional download as `.md` file.
    
- 🛠️ Simple HTML/CSS/JS—no frameworks, libraries, or back-end.
    

---

## 📦 How to Use

1. **Clone or Download the Repository:**
    
    bash
    
    CopyEdit
    
    `git clone https://github.com/DevMoraSamuel/DaggerheartStatsBlocks.git`
    
2. **Open `index.html` in Your Browser.**
    
    - No installation needed.
        
    - Works offline after first load.
        
3. **Choose a Form Type:**
    
    - Use the dropdown to switch between **Adversary** or **Environment** stat block creation.
        
4. **Fill Out the Form.**
    
    - Add all relevant data.
        
    - Use the "Add Feature" button to dynamically insert NPC or environmental features.
        
5. **Generate Markdown:**
    
    - Click **Generate Markdown** to scroll down and preview the formatted stat block.
        
    - Use **Copy** or **Download** to transfer it into your Obsidian vault or documentation.
        

---

## 📁 Project Structure

bash

```
DaggerheartStatsBlocks/ 
├── index.html       
# Main HTML page 
├── style.css        
# Themed, responsive styling (light + dark mode) 
├── script.js       
# Core form logic and markdown generation 
└── README.md        
# This file`
```

## ✅ Example Output

**Adversary Example:**

markdown

CopyEdit

```
## Jagged Knife Bandit (Standard, Tier 1)  
**Description:** A ragged rogue with quick hands and quicker feet.
**Motives & Tactics:** Profit, escape, throw smoke.  
**Difficulty:** 12   
**Thresholds:** 8/14   
**Hit Points:** 5   
**Stress:** 3   
**Attack Modifier:** +3   
**Standard Attack:** 
Daggers (Melee) — 1d8+1 physical damage   
**Experience:** Thief +2  
**Features:** - *From Above* — Deals 1d10+1 when attacking from above.
```

---

## 🤝 Contributions

Feel free to open issues or submit pull requests if you'd like to improve the layout, add templates, or enhance usability.

---

## ⚖️ License

This project is licensed under the **MIT License**

---

## 🎲 Inspired by

[Daggerheart](https://daggerheart.com/), by Darrington Press.

> _This is a fan-made tool. All content is inspired by and references Daggerheart RPG system for personal, non-commercial use._