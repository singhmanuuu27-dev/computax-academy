# CompuTax Academy Website

A full website clone (frontend + backend) inspired by the CompuTax Academy layout.

## Structure
```
computax-site/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── backend/
│   ├── server.js
│   └── package.json
└── README.md
```

## Run it locally

1. Open a terminal in the `backend` folder:
   ```
   cd backend
   npm install
   npm start
   ```
2. Open `http://localhost:3000` in your browser. Express serves the `frontend` folder automatically, and the API powers the courses, stats, notices, certificate verification, and login forms.

## What's dynamic (backend-driven)
- `GET /api/courses` — populates the "Popular Courses" grid
- `GET /api/stats` — populates the stats bar (students, courses, success rate)
- `GET /api/notices` — populates "Latest Notices"
- `POST /api/verify-certificate` — checks a certificate number against sample records
- `POST /api/login` — demo login handler for Branch/Admin login boxes (not real auth yet)
- `POST /api/contact` — accepts contact form submissions (logs to console; wire up email/DB as needed)

## Next steps for a production version
- Replace the in-memory arrays in `server.js` with a real database (MongoDB/MySQL/PostgreSQL)
- Add real authentication (hashed passwords + sessions/JWT) for branch/admin login
- Add a real gallery with uploaded images
- Swap the placeholder circular logo badge for your actual logo image
- Add your real contact form email delivery (e.g. Nodemailer)

Update the placeholder text, courses, contact details, and images with your institute's real information before publishing.
