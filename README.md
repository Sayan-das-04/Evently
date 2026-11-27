# 🎟️ Evently — Discover Extraordinary Experiences

**Evently** is a modern event discovery platform that helps users explore concerts, music festivals, comedy shows, technology events, and other exciting experiences.

Built with HTML, CSS, JavaScript, Bootstrap, Node.js, Express.js, and SerpApi, Evently fetches real-world event information based on users' search queries and locations.

🌐 **Live Demo:** https://evently-frontend-jz5pzovi4-sayan-das1.vercel.app/

---

## ✨ Features

- 🔍 **Event Search:** Discover events using keywords and locations.
- 📍 **Location-Based Discovery:** Find events in cities such as Kolkata.
- 🎵 **Event Categories:** Explore music, comedy, technology, festivals, and more.
- 📅 **Date & Category Filters:** Refine your event searches.
- ❤️ **Favorites:** Save your favourite events using LocalStorage.
- 🎫 **Direct Ticket Links:** Visit external event and ticket-booking websites.
- 🖼️ **Dynamic Event Images:** Display event thumbnails from search results.
- 📱 **Responsive Design:** Enjoy the platform across desktop, tablet, and mobile.
- 🔔 **Interactive Notifications:** Get feedback when using different features.

## 🛠️ Tech Stack

**Frontend**

- HTML5
- CSS3
- JavaScript
- Bootstrap
- Font Awesome

**Backend**

- Node.js
- Express.js
- SerpApi
- CORS
- dotenv

**API**

- Google Events Search via SerpApi

**Deployment**

- Frontend: Vercel
- Backend: Render

## ⚙️ How It Works

1. Users enter an event keyword and location.
2. The frontend sends a request to the Express.js backend.
3. The backend communicates with SerpApi.
4. Google Events search results are returned to the frontend.
5. Evently displays the available events with details and ticket links.

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Sayan-das-04/Evently.git
```

```bash
cd Evently
```

### 2. Install Backend Dependencies

Navigate to your backend directory:

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the backend directory:

```env
SERPAPI_KEY=your_serpapi_api_key
FRONTEND_URL=your_frontend_url
PORT=5000
```

Get your API key from [SerpApi](https://serpapi.com/).

**Important:** Never upload your `.env` file or expose your API key publicly.

### 4. Start the Backend

```bash
npm start
```

### 5. Run the Frontend

Open the frontend's `index.html` in your browser or use the VS Code Live Server extension.

> Adjust the directory commands according to your repository's actual folder structure.

## 🔗 API Endpoint

Evently uses the following backend endpoint:

```http
GET /api/events?q=music&location=Kolkata
```

**Query Parameters**

| Parameter  | Description          |
| ---------- | -------------------- |
| `q`        | Event search keyword |
| `location` | City or location     |

Example response:

```json
{
  "success": true,
  "events": []
}
```

## 🌍 Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Repository:** https://github.com/Sayan-das-04/Evently

## 🔐 Environment Variables

| Variable       | Description                      |
| -------------- | -------------------------------- |
| `SERPAPI_KEY`  | SerpApi authentication key       |
| `FRONTEND_URL` | Allowed frontend origin for CORS |
| `PORT`         | Backend server port              |

## 📸 Project Preview

Visit the live application to explore the interface and discover events.

**Live Website:**https://evently-frontend-jz5pzovi4-sayan-das1.vercel.app/

## 👨‍💻 Developer

**Sayan Das**

B.Tech — Information Technology

GitHub: [@Sayan-das-04](https://github.com/Sayan-das-04)

---

⭐ If you like this project, consider giving it a star!

**Evently — Find Your Next Experience.**
