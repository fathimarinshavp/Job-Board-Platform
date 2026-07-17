# Job Board Platform

A full-stack job board web application built using the MERN stack.
Users can view jobs, search for jobs, filter by category, and post new jobs.

**GitHub Repository:** [https://github.com/fathimarinshavp/Job-Board-Platform](https://github.com/fathimarinshavp/Job-Board-Platform)

---

## Screenshots

### Home Page
![Home Page](./Screenshots/Home.png)

### Job Listings
![Job Listings](./Screenshots/Joblist.png)

### Post a Job
![Post a Job](./Screenshots/Postjob.png)

### Footer
![Footer](./Screenshots/Footer.png)

---

## What this project does

- Shows a list of job postings fetched from the backend
- Users can search jobs by title or company name
- Users can filter jobs by category (Design, Development, Marketing, Sales, etc.)
- Users can post a new job using a form
- Fully responsive — works on mobile, tablet, and desktop

---

## Tech Stack

### Frontend

- React (with Vite)
- React Router DOM
- Axios
- React Icons
- Plain CSS

### Backend

- Node.js
- Express.js
- MongoDB (Local Database)
- Mongoose

---

## Project Structure

```text
Job-Board-Platform/
│
├── Frontend/
│   └── src/
│       └── Component/
│           ├── Header.jsx
│           ├── Hero.jsx
│           ├── JobList.jsx
│           ├── PostJob.jsx
│           └── Footer.jsx
│
├── Backend/
│   ├── server.js
│   ├── router.js
│   ├── connection.js
│   └── model/
│
├── Screenshots/
│   ├── Home.png
│   ├── JobList.png
│   ├── PostJob.png
│   └── Footer.png
│
└── README.md
```

---

## How to Run This Project

You need to run **two terminals** — one for the Backend and one for the Frontend.

### Step 1 — Start the Backend

Open a terminal and run:

```bash
cd Backend
npm install
node server.js
```

If it works, you will see:

```text
server running
mongodb connected
```

> Make sure MongoDB is running before starting the backend.

---

### Step 2 — Start the Frontend

Open another terminal and run:

```bash
cd Frontend
npm install
npm run dev
```

Open your browser:

```text
http://localhost:5173
```

---

## How to Use the App

1. View all available jobs on the home page.
2. Search jobs using the search bar.
3. Filter jobs by category.
4. Click **Post a Job** from the navigation bar.
5. Fill in the job details and submit the form.
6. The newly added job will appear in the job list.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jobs` | Get all job postings |
| POST | `/api/jobs` | Add a new job posting |

---

## Screenshots

### Home Page

Displays the navigation bar, hero section, search bar, and featured jobs.

![Home Page](./Screenshots/Home.png)

---

### Job Listings

Displays available jobs with category filtering.

![Job Listings](./Screenshots/JobList.png)

---

### Post a Job

Form used to submit a new job posting.

![Post a Job](./Screenshots/PostJob.png)

---

### Footer

Footer containing contact information, quick links, and social media icons.

![Footer](./Screenshots/Footer.png)

---

## Author

**Fathima Rinsha**

Built as part of a **MERN Stack Technical Assessment**.