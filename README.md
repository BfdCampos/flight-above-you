## Foreword

This is a [Google's Antigravity Development Tool](https://antigravity.google/) test.

Initial prompt:
```
I want to build a webapp using the supported frameworks and keeping it simple. It should be portable to both android and ios eventually if I want to but will be used as a website for now. The aim is, you give your coordinates and it uses flight api's to find which plan in within (x) radius of you to see what flight it is. The idea is from a user point of view is: I hear a plane, I should be able to look at the app quickly and see where it's going, where it came from, is it late, and where it is in the sky in relation to the coordinate you inputted. So it will say something like "approx 200 North East". Go
```

Many confirmations, blunders and begging for it to continue as it stopped randomly but eventually got it to work. Its ability to launch the browser and test features is incredible! A few extra prompts at the end to get it to format visuals, but functionally it worked great!

Sample picture:
<img width="924" height="1130" alt="image" src="https://github.com/user-attachments/assets/ca9bbd53-a37a-4c01-8e7d-4bb8db193451" />

---

# Flight Above You ✈️

A simple, beautiful web application that tells you what flights are flying over your head right now. It shows you where they are coming from, where they are going, and if they are approaching or flying away from you.

## 👋 Introduction

Welcome! If you want to run this project on your own computer, this guide is for you. We assume you have **zero experience** with web development, so we'll go through every step together.

## 🛠️ Prerequisites (What you need first)

Before we start, you need two pieces of software installed on your computer.

### 1. Node.js (The engine)
This allows your computer to run JavaScript outside of a browser.
- **Download**: Go to [nodejs.org](https://nodejs.org/).
- **Version**: Download the **LTS (Long Term Support)** version (usually on the left).
- **Install**: Run the installer and click "Next" through all the defaults.

### 2. Git (The downloader)
This helps you download the code from the internet.
- **Download**: Go to [git-scm.com](https://git-scm.com/downloads).
- **Install**: Download for your OS (Windows/Mac) and install with default settings.

---

## 🚀 Step-by-Step Guide

### Step 1: Get the Code
1.  Open your **Terminal** (Mac/Linux) or **Command Prompt / PowerShell** (Windows).
    *   *Tip: On Windows, press the Windows Key, type "PowerShell", and press Enter.*
2.  Navigate to where you want to save the project (e.g., your Desktop):
    ```bash
    cd Desktop
    ```
3.  Download this project:
    ```bash
    git clone https://github.com/your-username/flight-above-you.git
    ```
    *(Note: If you don't have a GitHub URL yet, you can just download the ZIP file from the website, unzip it, and open that folder in your terminal).*

4.  Go into the project folder:
    ```bash
    cd flight-above-you
    ```

### Step 2: Install the "Parts" (Dependencies)
This project uses other people's code (libraries) to work (like React for the interface and Tailwind for styling). You need to download them.

1.  In your terminal (inside the `flight-above-you` folder), type:
    ```bash
    npm install
    ```
2.  Wait a minute. You'll see a lot of text scrolling. This is normal! It's downloading all the tools into a folder called `node_modules`.

### Step 3: Run the App!
Now we turn the engine on.

1.  Type this command:
    ```bash
    npm run dev
    ```
2.  You should see something like this:
    ```
      VITE v5.4.11  ready in 250 ms

      ➜  Local:   http://localhost:5173/
      ➜  Network: use --host to expose
    ```
3.  **Open your web browser** (Chrome, Edge, Safari).
4.  Type this address into the bar: `http://localhost:5173`

🎉 **Congratulations! You are running the app locally!**

---

## 📱 How to Use It

1.  You will see a dark screen with a button: **"Find Flights Overhead"**.
2.  **Click it.**
3.  Your browser might ask: *"flight-above-you wants to know your location"*.
4.  Click **Allow**. (We need this to know where "overhead" is relative to you!)
5.  Wait a few seconds.
6.  You will see cards appear for every plane nearby!
    *   **Callsign**: The flight ID (e.g., AAL123).
    *   **Status**: 🛬 Approaching (coming towards you) or 🛫 Departing (flying away).
    *   **Route**: Where it came from and where it's going (e.g., JFK -> LHR).
    *   **Compass**: Shows you where to look in the sky (e.g., "North East").

## ❓ Troubleshooting

**"It says 'npm' is not recognized"**
- You didn't install Node.js correctly, or you need to restart your computer/terminal after installing it.

**"I don't see any flights"**
- Try increasing the **Radius** slider. You might be in a quiet area!
- Make sure you clicked "Allow" for location permissions.
- Sometimes the free API we use gets busy. Wait 10 seconds and try again.

**"The screen is blank"**
- Check your terminal. Did `npm run dev` show an error?
- Press `F12` in your browser to see the "Console" for any red error messages.

---

## 👩‍💻 For Developers (The Tech Stack)
If you are curious, this app is built with:
- **Vite**: For super fast building.
- **React**: For the user interface.
- **TailwindCSS**: For the styling.
- **OpenSky Network API**: For live flight positions.
- **ADSBdb API**: For flight route data.

