# How to Update Your Portfolio Website (Guide for Kevin)

This website is built with **pure HTML, CSS, and JavaScript**—there are no frameworks, no build tools, and no servers needed.

> **The Golden Rule:** Almost everything you will ever want to change lives inside **one file**:
> 👉 **`data/portfolio-data.js`**

---

## 1. How to Preview Changes on Your Computer
You do **not** need any special software.
1. Open `data/portfolio-data.js` in any text editor (Notepad, VS Code, TextEdit, or directly on GitHub).
2. Make your edits and save the file.
3. Double-click **`index.html`** to open it in Chrome, Safari, or Edge and see your changes immediately!

---

## 2. How to Edit Your Text, Bio, or Contact Info
Open `data/portfolio-data.js`:
- **Headline, Bio, Availability:** Edit the text inside quotes `"..."` under `profile: { ... }`.
- **Email, Phone, LinkedIn, Instagram:** Edit the `contact: { ... }` section.
  - To add your LinkedIn or Instagram, paste your profile link inside the quotes:
    ```js
    linkedin: "https://www.linkedin.com/in/your-name/",
    ```
  - Leave it as `""` if you want it hidden.

---

## 3. How to Add a New Project (e.g., Project 09)
1. **Add your images:**
   - Create a new folder inside `assets/projects/`, for example:
     `assets/projects/09-new-project/`
   - Put your exported images (`.jpg`, `.png`, or `.webp`) inside that folder.
2. **Add the project to `data/portfolio-data.js`:**
   - Find the `projects: [` list.
   - Copy an existing project block (from `{` to `},`), paste it at the top or bottom of the list, and change the text and image paths:
   ```js
   {
     id: "new-project",
     number: "09",
     title: "My New Project Title",
     subtitle: "Short one-line description of the project",
     category: "architecture", // Use: "architecture", "urban-research", or "fabrication"
     categoryLabel: "Architecture",
     year: "2026 Fall",
     studio: "Design Studio 3",
     type: "Academic Project",
     location: "Toronto",
     duration: "1 Month",
     instructor: "Professor Name",
     collaborators: "Individual",
     featured: false,
     coverImage: "assets/projects/09-new-project/cover.jpg",
     summary: "A short summary of your design concept.",
     description: [
       "First paragraph explaining the site and architectural concept.",
       "Second paragraph explaining structure, materials, and experience."
     ],
     plates: [
       {
         image: "assets/projects/09-new-project/cover.jpg",
         caption: "Axonometric — Overall view",
         aspect: "wide"
       },
       {
         image: "assets/projects/09-new-project/plan.jpg",
         caption: "Floor Plans & Sections",
         aspect: "wide"
       }
     ]
   },
   ```

---

## 4. How to Update Your Resume or Portfolio PDF
- Simply replace `Kevin Mao Resume.pdf` or `Kevin Mao portfolio.pdf` in the main folder with your new PDF using the **exact same file name**.
- If you prefer a different file name, update `resumePdf` or `portfolioPdf` in `data/portfolio-data.js`.

---

## 5. How to Host Free on GitHub Pages
1. Create a new public repository on GitHub (for example, `kevin-mao-portfolio` or `yourusername.github.io`).
2. Upload all files and folders from this directory (`index.html`, `styles/`, `js/`, `data/`, `assets/`, and your two PDFs).
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select **`main`** (or `master`) and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes and your live website URL will appear at the top of the Pages settings!

> **Tip for Networking:** You can send recruiters a direct link to a specific project by adding `#project=the-berg` or `#project=student-residence` to the end of your website URL!
