# Person API (Node + Express + MongoDB)

Simple CRUD web app for managing a `Person` collection (Name, Age, Gender, Mobile).

Features:
- GET /person : list people
- GET /person/new : show create form
- POST /person : create a person
- GET /person/:id/edit : show edit form
- PUT /person/:id : update a person
- GET /person/:id/delete : show delete confirm
- DELETE /person/:id : delete a person

Setup

1. Install dependencies

```bash
npm install
```

2. Start MongoDB (local) and run

```bash
npm run dev
```

By default the app connects to `mongodb://127.0.0.1:27017/persondb`. To use a different DB set `MONGODB_URI` environment variable.

Upload to GitHub

1. Initialize repo and push (example):

```bash
git init
git add .
git commit -m "Initial person-api"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

Then share the GitHub repository link as requested.
