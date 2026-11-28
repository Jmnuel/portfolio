---
title: Building TANOM for SSU AgriTech Pitch Fest 2026
date: 2026-11-12
summary: How Team Los Codigos built an offline-first GIS and AR crop suitability system for Catbalogan's farmers and won 1st Place at SSU Student AgriTech Innovation Pitch Fest 2026.
tags: competition, agritech, gis, react native
---

<!-- TODO (Manuel): add your own story — what pitching at the RIC Building felt like, the toughest technical challenge with ARCore or the 250 m grid, and what comes next for the regional round. Everything below sticks to facts from the project. -->

On November 10, 2026, Team Los Codigos pitched **TANOM** at the **SSU Student AgriTech Innovation Pitch Fest 2026**, held at the RIC Building at Samar State University and organized by **SSU SIGISDAC** and the **SSU Innovation Office** under the **DOST–PCAARRD RAISE Program Phase 2**. Out of six finalist teams, TANOM won **1st Place** and advanced to the regional competition.

## The problem

Nearly half of Filipino farm operators are 50 or older, and fewer than one in ten is under 30. New farmers often start without decades of local know-how, while El Niño, La Niña, typhoons, floods and landslides make every planting harder to judge.

## The scoring model

TANOM helps farmers decide **what to plant, where and when** across six crops — **Coconut, Abaca, Cacao, Rice, Cassava and Camote** — across **2,817** real 250 m × 250 m blocks in Catbalogan City:

`Score = Land × Season × Climate × (1 − Hazard)`

- **Land (0–100)**: Pre-computed per 250 m block from soil, slope, elevation, rainfall and temperature.
- **Season**: Weighted by the planting window for each month.
- **Climate**: Adjusted when PAGASA announces El Niño or La Niña conditions, pushed from the local agriculture office.
- **Hazard**: Flood, landslide and typhoon exposure weighted by crop tolerance.

## What it does

- **Works offline**: Land scores ship inside the Android app and calculate suitability with no signal; farmer reports queue and sync when signal returns.
- **AR crop preview**: Point the phone camera at the ground to preview mature crop height, growth over years and a spacing grid via Google ARCore.
- **Farm plan & spraying windows**: Planting reminders for fertilizing, weeding and harvest, plus hour-by-hour spraying windows with heavy-rain and dry-spell warnings.
- **Pests & reports**: Symptom-matching pest guide and photo-based problem reporting verified on the local agriculture office dashboard.
- **English and Waray**: Bilingual interface with large text and read-aloud support.

## How it's built

TANOM is structured into five connected parts:

- **Mobile app (Android)**: React Native and Expo (Expo Router, TypeScript), Mapbox (`@rnmapbox/maps`), ViroReact (`@reactvision/react-viro` on ARCore), SQLite (`expo-sqlite`), Zustand, TanStack Query, `i18next` (English & Waray) and Supabase.
- **Agriculture office dashboard**: Vite and React in TypeScript with Mapbox GL JS and Supabase, sharing the same scoring logic and design tokens as the mobile app.
- **Backend**: Supabase (PostgreSQL, anonymous auth for farmers, staff auth, storage and Row Level Security).
- **Geospatial pipeline**: Python (`rasterio`, `shapely`, `pyproj`, `numpy`) building the 2,817 Catbalogan cells from Copernicus DEM, SoilGrids, ERA5 (Open-Meteo), Sentinel-2 NDVI, OpenStreetMap, JMA best track, FAO EcoCrop and PSGC boundaries.
- **3D web showcase**: Vite, React, Three.js, React Three Fiber, Motion and Lenis on Vercel, featuring an interactive 3D elevation map of Catbalogan.

## Try it

Explore the interactive 3D showcase at [tanom-seven.vercel.app](https://tanom-seven.vercel.app/) or read the [case study](/projects/tanom).
