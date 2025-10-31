#  Hotel Management System — Angular + .NET API Integration

This project is a full-stack **Hotel Management System** that demonstrates secure API integration between an **Angular frontend** and a **.NET Web API backend**, with complete **Role-Based Authorization**.

---

##  Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | Angular 18 (Standalone Components, Routing, HttpClient, Auth Guards) |
| **Backend** | .NET 8 Web API |
| **Database** | SQL Server (Entity Framework Core) |
| **Auth** | JWT Authentication + Role-based Access Control |
| **Build Tools** | Vite (Angular), EF Core Migrations (.NET) |

---

##  Features

-  JWT-based Authentication
-  Role-based Authorization (`admin`, `user`)
-  CRUD operations on hotels
-  Full API integration using Angular HttpClient
-  Guards for route protection
-  Standalone Angular Components (no NgModules)
-  Reactive UI using Angular Signals

---

##  Architecture Overview

```text
Frontend (Angular)
│
├── AuthService → manages JWT & login state
├── RoleGuard → restricts access by user role
├── HotelService → integrates with .NET API
├── Components
│   ├── Login
│   ├── AddHotel (Admin only)
│   └── HotelList (Authenticated users)
│
└── HttpClient → calls → https://localhost:7243/api/Hotel
