<div align="center">

<img src="./assets/repo-banner.svg" alt="NEERAJ FITNESS STUDIO" width="100%" />

<br/>

![Build Status](https://img.shields.io/badge/Next.js_Build-Verified-F59E0B?style=for-the-badge) [![GitHub Repo](https://img.shields.io/badge/Source-GitHub-1B1D24?style=for-the-badge&logo=github)](https://github.com/neerajjyadavv11/neeraj-fitness-studio) [![LinkedIn](https://img.shields.io/badge/LinkedIn-Neeraj_Yadav-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/neeraj-yadav-a53a84458/) [![Email](https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:neerajjyadavv11@gmail.com)

</div>

---

### Overview

Full-stack fitness studio platform built with Next.js App Router, TypeScript, Tailwind CSS v4, and MongoDB. Combines public studio showcases with member workout split generation, nutrition planning, membership management, and admin dashboards.

- **Author Profile:** [github.com/neerajjyadavv11](https://github.com/neerajjyadavv11)

---

### Architecture & Key Modules

| Module / Path | Responsibility |
|---|---|
| `src/app/page.tsx` & `src/app/globals.css` | Dark-and-amber executive landing page, hero metrics, and membership overview |
| `src/app/workouts/page.tsx` | Structured weekly training split generator by experience level and goal |
| `src/app/diet-plans/page.tsx` | Calorie/macro meal planner with veg and non-veg presets |
| `src/app/membership/page.tsx` & `register/` | Membership plan comparison wired cleanly to member onboarding |
| `src/app/dashboard/page.tsx` & `admin/page.tsx` | Authenticated member analytics (`Recharts`) and admin roster views |
| `src/app/api/` & Mongoose Models | `User`, `Workout`, `DietPlan`, and `Contact` APIs secured with `jose` + `bcryptjs` |

---

### Tech Stack

<p align="left">
  <img src="https://skillicons.dev/icons?i=nextjs,ts,react,tailwind,nodejs,mongodb,git&theme=dark" alt="Tech Stack" />
</p>

---

### Local Development

```bash
git clone https://github.com/neerajjyadavv11/neeraj-fitness-studio.git
cd neeraj-fitness-studio
npm install
# Set MONGODB_URI and JWT_SECRET in .env.local
npm run dev
```

---

### Developer

**Neeraj Yadav** — B.Sc. Computer Science (`2024 – Expected 2027`), Thakur College of Science & Commerce, Mumbai  
+91 84460 64681 · [neerajjyadavv11@gmail.com](mailto:neerajjyadavv11@gmail.com) · [LinkedIn](https://www.linkedin.com/in/neeraj-yadav-a53a84458/) · [Portfolio Dashboard](https://github.com/neerajjyadavv11)
