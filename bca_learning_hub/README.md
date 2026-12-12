# BCA Learning Hub

A responsive, static starter website for a public BCA learning portal.

## Included in this starter
- Homepage and navigation
- Semester 1–6 placeholders (no university syllabus assumed)
- Initial subject areas: Web Development, Software Engineering, Data Science, DBMS and Java Programming
- Subject search
- Sample interactive quiz
- Practice and project sections
- Responsive mobile layout

## Run locally
Open `index.html` in a browser. For a better local development experience, use VS Code with the Live Server extension.

## Publish with GitHub Pages
1. Create a GitHub repository named `softwareengineeringexe.github.io` if `softwareengineeringexe` is your GitHub username and you want the root site URL.
2. Upload all files from this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the deployment and open the URL shown in Pages.

For a project repository with another name, the URL will be `https://USERNAME.github.io/REPOSITORY-NAME/`.

## Add subjects and semesters
Edit `data.js`.
- Add or rename semester entries in `portalData.semesters`.
- Add subject objects in `portalData.subjects`.
- Each subject has `name`, `icon`, `description`, `topics`, and `status`.

The current subjects are starter categories based on initial planning, not a verified university syllabus.

## Important
This is a static public website. Do not put passwords, private student data, API secrets or confidential files in this repository. Anyone can view content published through GitHub Pages. Authentication, saved progress and a protected admin panel can be added later using a backend service.
