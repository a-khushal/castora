# 🎙️ [Castora] – The Studio-Grade Browser Recording Platform

[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

[Castora] is a **Riverside.fm clone** — a browser-based platform to record, edit, and collaborate on **studio-quality podcasts and videos**, with local recording and progressive upload. Designed for creators, podcasters, and teams who demand professional-grade content without technical hassle.

---

## 🚀 Features

- 🎥 **Local Audio & Video Recording** (no internet dropouts)
- 📁 **Progressive Uploads** (resumable, chunked uploads)
- 🎙️ **Separate Tracks per Participant**
- ✂️ **AI-Powered Transcripts & Text-Based Editing**
- 📹 **Clip Generator** for Social Media
- 🌐 **Multi-Guest Studio Rooms** (WebRTC-based)
- 🔒 **Cloud Storage Integration** (AWS S3/Supabase)
- 🎛️ **Live Producer Dashboard** (Media Board, Overlays)

---

## 🧑‍💻 Tech Stack

| Frontend   | Backend        | Media Handling      | AI/Editing        | Storage      |
|------------|----------------|--------------------|-------------------|--------------|
| Next.js    | Node.js (Express/Next API routes) | MediaRecorder API | OpenAI Whisper API | S3/Supabase  |
| TailwindCSS| WebSockets      | WebRTC (SFU - LiveKit/Mediasoup) | Custom NLP Tools   | Firebase (optional) |

---

## 📂 Folder Structure

