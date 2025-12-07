# Quick Start Guide 🚀

Get up and running with your React assignment in 5 minutes!

## Step 1: Clone Your Repository

```bash
git clone [YOUR-REPOSITORY-URL]
cd assignment_1
```

## Step 2: Install Dependencies

```bash
npm install
```

This will install React and all necessary packages. It may take a minute or two.

## Step 3: Start the Development Server

```bash
npm run dev
```

You should see output like:

```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## Step 4: Open in Browser

1. Open your web browser
2. Go to `http://localhost:5173`
3. You should see the assignment page!

## Step 5: Start Coding!

1. Open `src/App.jsx` in your code editor
2. Look for comments starting with `TODO`
3. Complete each exercise in order
4. Save your file - changes appear automatically in the browser!

## 🎯 Your First Task

Try this to see how React works:

1. In `src/App.jsx`, find the `Welcome` function (around line 11)
2. Replace the return statement with:
   ```jsx
   return <div><h2>Welcome to React Fundamentals!</h2></div>
   ```
3. Save the file
4. Check your browser - it updates automatically! ✨

## 📁 Project Structure

```
assignment_1/
├── src/
│   ├── App.jsx       ← Your main work file (complete the TODOs here!)
│   ├── App.css       ← Styling (already done for you)
│   ├── main.jsx      ← Entry point (don't need to change)
│   └── index.css     ← Global styles (already done for you)
├── public/           ← Static assets
├── package.json      ← Project dependencies
└── README.md         ← Full assignment instructions
```

## 🔄 Save Your Work

After completing some exercises:

```bash
# See what files changed
git status

# Add your changes
git add src/App.jsx

# Commit with a message
git commit -m "Completed Exercise 1 and 2"

# Push to GitHub
git push
```

## 🆘 Common Issues

### Port already in use?
If you see "port 5173 is already in use":
```bash
npm run dev -- --port 3000
```

### Changes not showing?
1. Make sure you saved the file
2. Check the terminal for errors
3. Try refreshing the browser (Cmd+R or Ctrl+R)

### npm install fails?
Make sure you have Node.js installed:
```bash
node --version
```
You need version 18 or higher.

## 💡 Pro Tips

1. **Keep the terminal open** while working - you'll see errors here
2. **Open browser console** (F12) - you'll see JavaScript errors here
3. **Save often** - changes update immediately
4. **Read comments carefully** - they contain helpful hints
5. **Work in order** - exercises build on each other

## 🎓 What You're Learning

- ✅ **Exercise 1**: Creating components
- ✅ **Exercise 2**: Using props to pass data
- ✅ **Exercise 3**: Managing state with useState
- ✅ **Exercise 4**: Conditional rendering
- ✅ **Exercise 5**: Rendering lists
- ✅ **Exercise 6**: Handling forms

## 📚 Need Help?

1. Read the full README.md
2. Check lecture materials
3. Visit [React.dev](https://react.dev)
4. Ask in office hours

## ✅ When You're Done

1. Test all exercises work correctly
2. Commit all your changes
3. Push to GitHub
4. Submit the repository link

---

**You've got this! Have fun learning React! 🎉**

