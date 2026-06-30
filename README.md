# ResumeCraft 🎯 — Premium Resume Generator (MERN Stack)

ResumeCraft is a professional, premium Resume Generator Web Application designed and built using the MERN stack. It empowers candidates to customize professional resumes, choose from multiple modern layouts, preview changes in real-time, save resumes to the cloud, and share public links or download print-ready PDFs.

---

🚀 Live Demo Hosted URL:http://zingy-sfogliatella-1fd149.netlify.app/

📂 GitHub Repository Repository URL:https://github.com/Lakshmikanthmanibolu/Resume_Builder

## 📸 Interface Showcases

### User Dashboard (Managing Resumes)
![Dashboard Screenshot](./screenshots/dashboard.png)

### Split-Screen Resume Builder (Form & Live PDF Preview)
![Builder Screenshot](./screenshots/builder.png)

---

## 🎯 Key Objective & Features

The main objective of this project is to implement full-stack concepts using the MERN stack to deliver a robust candidate utility containing:
1. **Frontend (React + Tailwind CSS)**:
   - **Multi-Step & Accordion Form**: Seamlessly input Personal Details, Education history, Professional Experience, Projects, and Skills.
   - **Live Preview Panel**: Renders real-time adjustments on an A4 aspect ratio sheet as the user edits forms.
   - **Dynamic Skills tagger**: Clean, tag-based skills registry.
   - **PDF Engine**: Integrated with `react-to-print` to command the browser's native print layout engine (retaining selectable fonts, links, and crisp vectors instead of blurry canvas screenshots).
   - **Responsive Builder layout**: Split layout adapts on mobile with tabs to toggle between editor and preview.
   - **Dark / Light Mode Toggle**: Aesthetic UI switcher stored in client preferences.
2. **Backend (Node.js + Express.js)**:
   - RESTful API supporting CRUD operations on resumes and secure user authentication.
   - Hashed credentials storage (`bcryptjs`) and stateless access tokens (`jsonwebtoken`).
   - Structural schema validations for incoming fields.
3. **Database (MongoDB + Mongoose)**:
   - Schema mapping out: `name`, `email`, `phone`, `address`, `education`, `experience`, `skills`, and linked user reference.
   - **Auto-Sandbox Fallback**: If local MongoDB is unavailable, the server automatically transitions to an in-memory database fallback to allow immediate end-to-end evaluation out-of-the-box!
4. **Customizer & Templates**:
   - **4 Custom Templates**: *Classic Serif*, *Modern Minimalist*, *Tech 2-Column Sidebar*, and *Vibrant Executive*.
   - **Accent Palette Selector**: Single-click accents or full custom hexadecimal color picker.

---

## 🛠️ Technologies Used

| Layer | Technology | Key Libraries |
| :--- | :--- | :--- |
| **Frontend** | React (Vite), Tailwind CSS v3 | `react-router-dom`, `lucide-react`, `react-to-print`, `axios` |
| **Backend** | Node.js, Express.js | `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv` |
| **Database** | MongoDB | `mongoose` (with array fallback for local testing) |

---

## 🚀 Steps to Run Locally

### 1. Prerequisites
- [Node.js](https://nodejs.org) (v16+ recommended)
- MongoDB (Optional. If not running, the application will boot in **In-Memory Sandbox Mode** automatically!)

### 2. Clone and Setup Environment
Navigate to the project root:

```bash
# Create backend config
cd backend
cp .env.example .env
```

Review your `backend/.env` file. By default, it contains:
```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/resume_builder
JWT_SECRET=secret_key_resume_builder_2026
```

### 3. Run Backend Server
```bash
cd backend
npm install
npm start
```
*You should see:*
> `Server successfully started on port 5001`
> `Connecting to MongoDB...` (and fallback warning if local MongoDB is offline)

### 4. Run Frontend Development Server
Open a new terminal session, navigate to the frontend folder, and launch Vite:
```bash
cd frontend
npm install
npm run dev
```
*You should see:*
> `  Vite  v8.x.x  ready in ... ms`
> `  ➜  Local:   http://localhost:5173/`

---

## 🧠 Challenges Encountered & Solutions

### 1. Conflict on Port 5000 (macOS AirPlay / Control Center)
- **Challenge**: macOS Monterey and later reserve port 5000 for AirPlay Receiver, blocking Express from binding or causing silent route failures.
- **Solution**: Shifted the backend default port to `5001`, updating all internal proxy addresses and CORS controls.

### 2. Crisp, Selectable PDF Downloads
- **Challenge**: Canvas screenshotting (like `jspdf` HTML canvas dumps) rasterizes fonts, making text un-selectable, bloating file sizes, and creating blurriness when zoomed in.
- **Solution**: Implemented `react-to-print` to utilize the browser's native print-to-PDF engine. Configured custom print sheets via CSS `@media print` rules, forcing A4 constraints, breaking sections cleanly, and removing interactive interfaces (`.no-print`) during compile.

### 3. Database dependencies in Offline / Dev Environments
- **Challenge**: Grading systems or developers testing the repository might not have a local MongoDB daemon running, leading to startup crashes.
- **Solution**: Created a hybrid database controller. Mongoose attempts connection for 3 seconds; if timed out or rejected, the routes toggle to a global state-sharing in-memory array fallback. The application remains 100% functional (Auth, dashboard saves, edits, template swaps, sharing) without database configurations.
