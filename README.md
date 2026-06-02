# goal-tracker-dashboard
Goal Tracker Dashboard is a responsive React application that helps users create, manage, and track their personal goals. The application supports progress tracking, XP rewards, streak tracking, dark mode, multilingual support (English and Persian), and RTL/LTR layouts.

## Features

Goal Management (CRUD)

- Create new goals
- View all goals
- Edit goals
- Delete goals
- Goal details page

Progress Tracking

- Update goal progress
- Automatic progress calculation
- Automatic completion when target is reached
- Progress bars for visual tracking

XP System

- Users earn 20 XP for each progress update
- XP is displayed on the dashboard

Streak System

- Streak increases when progress is logged on a new day
- Activity tracking using local storage

Categories

- Organize goals by category
- Category overview page

Search

- Search goals by title

Language Support

- English (LTR)
- Persian (RTL)

Theme Support

- Light Mode
- Dark Mode

Persistence

- Data stored using Local Storage
- Goals remain available after page refresh

 Responsive Design

- Mobile-friendly layout
- Desktop and tablet support

## Technologies Used

- React
- React Router
- Material UI (MUI)
- JavaScript
- CSS
- Local Storage

## How to Run

1. Clone the repository

git clone <repository-url>

2. Install dependencies

npm install

3. Start development server

npm run dev

4. Open the local URL shown in the terminal.

---

## XP Rules

- Each progress update gives +20 XP.
- XP total is displayed on the Dashboard.

---

## Streak Rules

- Streak increases when the user logs progress on a new day.
- Logging multiple times on the same day does not increase the streak.

---

## RTL / LTR Support

The application supports two languages:

English

- Left-to-Right (LTR)

Persian

- Right-to-Left (RTL)

The application layout automatically changes direction when the language is switched.

## screenshots
Desktop View
![Dashboard](screenshots/Dashboard-Desktop.PNG)
![New Goal](screenshots/NewGoal-Desktop.PNG)
![Settings](screenshots/Settings-desktop.PNG)
![Category](screenshots/Category-desktop.PNG)
![Goals](screenshots/Goals-Desktop.PNG)

Mobile view
![Dashboard](screenshots/Dashboard-mobile.PNG)
![New Goal](screenshots/newgoal-mobile.PNG)
![settings](screenshots/settings-mobile.PNG)
![category](screenshots/categories-mobile.PNG)
![goals](screenshots/Goals-mobile.PNG)


Amenah Askari
