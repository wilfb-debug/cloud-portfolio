# Cloud Engineering Portfolio

Static portfolio website built with HTML, CSS, and JavaScript for Wilfred Ballo (Wilf), based in St Helens, UK.

## What Is Included

* `public/index.html`: Home page with a one-line introduction, top projects, skills tied to real project use, Google Cloud certification roadmap, and contact placeholders.
* `public/finance-tracker.html`: Case study for Personal Finance Tracker on Google Cloud.
* `public/upview-media.html`: Case study draft for Upview Media on Google Cloud, with clear placeholders where facts are still needed.
* `public/about.html`: Work background, current Google Cloud study plan, and target engineering roles.
* `public/styles.css`: Mobile-first, high-contrast dark blueprint stylesheet with the "What Runs Where" layout.
* `public/main.js`: Small script for mobile menu toggle and active navigation link state.
* `firebase.json` and `.firebaserc`: Firebase Hosting configuration serving `public/` with clean URLs.
* `.github/workflows/firebase-deploy.yml`: GitHub Actions pipeline deploying `public/` to Firebase Hosting on pushes to `main`.

## Architecture Diagram

```text
+-------------------------------------------------------------------+
| GitHub Repository (main branch)                                   |
|  - public/ (HTML, CSS, JS)                                        |
|  - firebase.json, .firebaserc                                     |
|  - .github/workflows/firebase-deploy.yml                          |
+-------------------------------------------------------------------+
                                  |
                                  | Push to main
                                  v
+-------------------------------------------------------------------+
| Firebase Hosting                                                  |
|  - Serves static files from public/                               |
|  - Managed HTTPS included                                         |
|  - Custom domain supported later                                  |
+-------------------------------------------------------------------+

Workload Architecture ("What Runs Where"):
  Finance Tracker (FastAPI, X-API-Key) ----+
                                           +---> Google Cloud Run
  Upview Media (Media delivery workflow) --+     (Serverless, scale to zero)
                                                   |          |
                                                   v          v
                                            Cloud Firestore  Cloud Storage
                                            (Transactions)   (Media assets)
```

## Local Preview

Run a local static server from inside `cloud-portfolio`:

```bash
python3 -m http.server 8000 --directory public
```

Open `http://localhost:8000` in your browser to check layout, navigation, and contrast on desktop and mobile views.

## Firebase Hosting Deployment Plan

1. Create a Firebase project and add a Hosting site in Firebase.
2. Replace `YOUR_FIREBASE_PROJECT_ID` in `.firebaserc` and `.github/workflows/firebase-deploy.yml` with your confirmed project ID.
3. Add the `FIREBASE_SERVICE_ACCOUNT` secret in your GitHub repository settings.
4. Push changes on `main` to trigger the GitHub Actions workflow.
5. Verify the site loads over HTTPS on the Firebase Hosting URL.
6. Connect a custom domain later in Firebase Hosting when ready, keeping SSL/TLS managed automatically.
