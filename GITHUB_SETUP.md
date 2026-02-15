# How to Upload Your Project to GitHub

You are currently seeing the error:
`'git' is not recognized as the name of a cmdlet`

This means **Git is not installed** on your computer. You must install it first.

---

## 🟢 Step 1: Install Git
1. **Download Git**: Go to [git-scm.com/download/win](https://git-scm.com/download/win).
2. **Run Installer**: meaningful defaults are fine. just keep clicking "Next".
3. **Verify Installation**:
   - Open a **New Terminal** (VS Code: Terminal > New Terminal).
   - Type: `git --version`
   - If it shows a version number (e.g., `git version 2.43.0`), you are ready!

---

## 🟢 Step 2: Configure Git (First Time Only)
Run these commands in your terminal, replacing the name and email with yours:
```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

## 🟢 Step 3: Create a Repository on GitHub
1. Go to [github.com/new](https://github.com/new).
2. **Repository name**: `resume-analyzer` (or whatever you like).
3. **Description**: "AI Resume Analyzer with React & Python".
4. **Public/Private**: Choose one.
5. **Initialize**: Do NOT check "Add a README file" or .gitignore (we already made them locally).
6. Click **Create repository**.

---

## 🟢 Step 4: Upload Your Code
Copy the commands GitHub shows you under **"…or create a new repository on the command line"**, or use these exact commands in your project folder:

```powershell
# 1. Initialize Git in your project
git init

# 2. Add all your files (the .gitignore will keep it clean!)
git add .

# 3. Commit your changes
git commit -m "Initial commit"

# 4. Link to your GitHub repository (Replace URL with YOUR repository link)
git remote add origin https://github.com/YOUR_USERNAME/resume-analyzer.git

# 5. Rename branch to main
git branch -M main

# 6. Push your code!
git push -u origin main
```
---

### ✅ Done!
Refresh your GitHub page, and your code will be there!
