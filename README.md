<div align="center">

#  MY GO TO PLACE

### Discover restaurants. Explore food. Reserve your table.

A full-stack restaurant discovery and dine-in reservation platform connecting **Food Lovers** with **Restaurant Owners** in one place.

> **ONE PLATFORM · TWO USER ROLES · CONNECTED DINING EXPERIENCE**
>
> Discover restaurants, explore food, manage dining tables, and handle reservations through dedicated user experiences.

<br/>

</div>

---

##  About the Project

**MY GO TO PLACE** brings restaurant discovery and dine-in reservations together in one full-stack application. Food Lovers can explore restaurants and reserve tables, while Restaurant Owners can manage their digital presence, menus, tables, and incoming reservations.

---

> **PROJECT FOCUS**
>
> A role-based restaurant platform designed to connect customers with restaurant businesses through discovery, menu exploration, and table reservations.

|  Food Lovers |  Restaurant Owners |
|---|---|
| Discover restaurants and food posts | Create and manage a restaurant profile |
| Explore menus and signature dishes | Publish food posts and manage menus |
| View restaurant details and dining options | Create tables and manage availability |
| Check availability and reserve a table | View and manage customer reservations |

##  Key Features

<details open>
<summary><strong>Food Lover Experience</strong></summary>

- Account registration, email OTP verification, login, and password recovery.
- Restaurant feed and restaurant directory for discovering places to eat.
-  Restaurant profiles, food posts, menus, and featured dishes.
-  Dining-table availability and reservation workflows.
-  Personal reservation information and booking status.

</details>

<details open>
<summary><strong>Restaurant Owner Experience</strong></summary>

-  Restaurant account registration and profile management.
-  Food and restaurant post publishing and management.
-  Menu item management and signature-dish presentation.
-  Dining-table creation and availability management.
-  Customer reservation review and management through an owner dashboard.

</details>

<details>
<summary><strong>Platform and Engineering Features</strong></summary>

- Role-based access for Food Lovers and Restaurant Owners.
- Real-time communication for table updates using Socket.IO.
- Image upload and processing, with local storage and optional Cloudinary integration.
- API request validation using Zod.
- Centralized error handling, rate limiting, and security middleware.
- Optional Redis integration for multi-instance real-time events and rate limiting.

</details>

---

##  Application Preview

> **EXPLORE THE INTERFACE** — The gallery below highlights the main customer and restaurant-owner journeys.

The screenshots below are stored in `docs/mygotoplaces_screenshots/` and show the application's main user journeys.

### Welcome and Authentication

| Welcome Page | Food Lover Registration |
|:---:|:---:|
| ![Welcome page](docs/mygotoplaces_screenshots/welcome%20page%20of%20food%20lover.png) | ![Food lover registration](docs/mygotoplaces_screenshots/create%20food%20lover%20account.png) |

| Restaurant Registration | Food Lover Login |
|:---:|:---:|
| ![Restaurant registration](docs/mygotoplaces_screenshots/create%20restaurant%20account.png) | ![Food lover login](docs/mygotoplaces_screenshots/login%20as%20food%20lover.png) |

| Restaurant Login | Additional Account Screen |
|:---:|:---:|
| ![Restaurant login](docs/mygotoplaces_screenshots/login%20as%20restaurant.png) | ![Account screen](docs/mygotoplaces_screenshots/Screenshot%202026-12-24%20102614.png) |

### Food Lover Discovery

| Home Feed | Restaurant Directory |
|:---:|:---:|
| ![Home feed](docs/mygotoplaces_screenshots/home%20feed.png) | ![Restaurants](docs/mygotoplaces_screenshots/restaurants.png) |

| Restaurant View | Menu |
|:---:|:---:|
| ![Restaurant view](docs/mygotoplaces_screenshots/restaurant%20view%20from%20food%20lover.png) | ![Menu](docs/mygotoplaces_screenshots/menu.png) |

| Unique Menus | Restaurant Profile |
|:---:|:---:|
| ![Unique menus](docs/mygotoplaces_screenshots/unique%20menus.png) | ![Restaurant profile](docs/mygotoplaces_screenshots/restaurant%20profile.png) |

### Restaurant Owner Dashboard

| Restaurant Dashboard | Create Dining Table |
|:---:|:---:|
| ![Restaurant dashboard](docs/mygotoplaces_screenshots/restaurant%20dashboard.png) | ![Create dining table](docs/mygotoplaces_screenshots/create%20dinning%20table.png) |

---

---

## Technology Stack

| Frontend | Backend & Data | Supporting Tools |
|---|---|---|
| React 18 | Node.js | Socket.IO |
| Vite | Express.js | Nodemailer |
| React Router | MongoDB & Mongoose | Multer & Sharp |
| Tailwind CSS | Zod validation | Cloudinary (optional) |
| Framer Motion | JWT & bcrypt | Redis (optional) |
| Axios | REST APIs | Helmet, CORS, rate limiting |

---

##  Application Architecture

The application follows a **modular client-server architecture**. The React client communicates with the Express API through Axios. Backend middleware handles authentication, validation, and security before requests reach feature modules and services. MongoDB stores application data, while Socket.IO supports real-time communication.

```mermaid
flowchart TD
    U[Food Lover / Restaurant Owner] --> FE[React + Vite Frontend]
    FE --> UI[Feature Pages & Shared Components]
    UI --> AX[Axios API Client]
    AX --> API[Node.js + Express API]
    API --> MW[Security, Auth & Validation Middleware]
    MW --> MOD[Feature Modules & Services]
    MOD --> DB[(MongoDB / Mongoose)]
    MOD --> IMG[Image Storage]
    MOD --> MAIL[Nodemailer]
    FE <--> RT[Socket.IO]
    API <--> RT
    IMG -. Optional .-> CL[Cloudinary]
    API -. Optional .-> REDIS[(Redis)]
```

### Project Structure

```text
my-go-to-place/
├── client/
│   └── src/
│       ├── api/              # API clients and request helpers
│       ├── components/       # Shared UI components
│       ├── context/          # Authentication and toast contexts
│       ├── features/         # Auth, feed, dining, directory, owner, profile
│       ├── hooks/            # Reusable React hooks
│       ├── realtime/         # Socket.IO client integration
│       ├── routes/           # Routes and access guards
│       └── styles/           # Global and feature styles
├── server/
│   ├── src/
│   │   ├── config/           # Database and environment configuration
│   │   ├── middleware/       # Auth, validation, security, error handling
│   │   ├── models/           # Mongoose models
│   │   ├── modules/          # Feature routes and business logic
│   │   ├── realtime/         # Socket.IO server integration
│   │   └── services/         # Email and image-storage services
│   ├── scripts/
│   ├── tests/
│   └── .env.example
└── docs/
    ├── ARCHITECTURE.md
    ├── AI_DEVELOPMENT.md
    └── mygotoplaces_screenshots/
```

**More project documentation:** [Architecture](docs/ARCHITECTURE.md) · [AI Development Notes](docs/AI_DEVELOPMENT.md)

---

---

##  Setup and Run

### Requirements

- Node.js 20 or later and npm
- MongoDB (local instance or MongoDB Atlas)
- SMTP account for verification and password-recovery emails

### Installation

1. Clone the repository and open the project directory.
2. Install dependencies in both `server` and `client` directories using their package manifests.
3. Create the backend environment file using `server/.env.example` as the configuration reference.
4. Configure the MongoDB connection, frontend origin, authentication secrets, OTP settings, and SMTP credentials.
5. Start the backend and frontend development servers separately using the development scripts defined in their respective package files.
6. Open the frontend in your browser.

| Service | Local address |
|---|---|
| React / Vite frontend | `http://localhost:5173` |
| Express backend | `http://localhost:5000` |
| Backend health endpoint | `http://localhost:5000/api/health` |

Cloudinary and Redis are optional. Local image-storage support is available. Keep environment files and all real credentials private; never commit secrets to the repository.

---

---

##  Testing and Quality

The project includes backend automated tests under `server/tests/` and a frontend production-build script in the client package configuration.

**Key workflows considered during testing and debugging:**

- [x] Food Lover registration, verification, login, and password recovery
- [x] Restaurant registration and login
- [x] Restaurant discovery, profiles, posts, and menus
- [x] Owner profile, post, menu, and table management
- [x] Table availability and reservation workflows
- [x] Reservation review and management by user role

Validation schemas, centralized error handling, rate limiting, and frontend loading/error states help the application handle common invalid requests and runtime failures. Automated tests and manual browser checks serve complementary roles.

---

##  AI-Assisted Development — Code0

The **Code0 VS Code Extension** was used as an AI-assisted coding tool during development. It supported understanding existing code, exploring implementation approaches, troubleshooting, and preparing development data. AI suggestions were treated as assistance and considered against the project's architecture and expected application behaviour.

[![Code0 VS Code Extension]]

| Development activity | How Code0 supported the work | Review and outcome |
|---|---|---|
| **Error handling** | Helped examine API error responses and frontend feedback for failed requests. | Relevant error-handling paths were reviewed to keep failure feedback consistent with the application's patterns. |
| **API validation** | Assisted with request fields, expected formats, and invalid-input handling. | Validation schemas and Zod middleware were checked at the API boundary for predictable request handling. |
| **Cross-stack debugging** | Helped interpret errors and trace issues between React components and Express routes. | The component, API client, route, and service flow were examined to assess proposed fixes. |
| **Development data** | Assisted in preparing sample data for restaurant, menu, feed, table, and reservation screens. | Sample fields were compared with the application's data models and the screens that consume them. |
| **Feature refinement** | Helped explore implementation approaches and refine existing frontend and backend code. | Changes were considered in the context of the modular architecture and relevant application workflows. |

Code0 supported the development process; it did not replace developer decisions, code review, or testing. The developer remains responsible for understanding the implementation and evaluating AI-generated suggestions.

---

---

##  Known Limitations and Future Work

- Email verification and password recovery require correctly configured SMTP credentials and a reachable email provider.
- Cloudinary and Redis require additional configuration when those optional integrations are enabled.
- A public hosted demonstration link is not currently included; the screenshots above provide a visual walkthrough.
- Further production validation should include deployment-specific end-to-end testing, monitoring, and load testing under realistic concurrent usage.

---

## 🔗 Project Links

| Resource | Link |
|---|---|
| **GitHub Repository** | [sarthakghimire11/my-go-to-place](https://github.com/sarthakghimire11/my-go-to-place) |
| **Code0 Extension** | [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0) |
| **Architecture Documentation** | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| **AI Development Documentation** | [docs/AI_DEVELOPMENT.md](docs/AI_DEVELOPMENT.md) |

---

<div align="center">

**MY GO TO PLACE**

### Discover. Explore. Dine.

*Connecting Food Lovers and Restaurant Owners through technology.*

<sub>Built with React · Node.js · Express · MongoDB · Socket.IO</sub>

</div>

## License

No open-source license has been specified for this repository. All rights remain with the project author unless a license is added.




