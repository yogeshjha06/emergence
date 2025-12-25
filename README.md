# ⚡ India Energy Dashboard - EMERGENCE

<p align="center">
  <img src="./public/icon.png" alt="Energy Dashboard" width="120" height="120"/>
</p>

<p align="center">
  <strong>Real-time AI-powered energy intelligence platform for India</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js"/>
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react"/>
  <img src="https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript"/>
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker"/>
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge"/>
</p>

---

## 🌟 Overview

**India Energy Dashboard (EMERGENCE)** is a cutting-edge, AI-powered tactical operations platform that provides real-time insights into India's energy landscape. Built with modern web technologies and powered by advanced AI models, it aggregates data from multiple government sources, live APIs, and satellite feeds to deliver comprehensive energy market intelligence.

---

## 🎯 Problem Statement

India's energy sector is rapidly evolving with:
- **Growing renewable energy capacity** (Solar, Wind, Hydro)
- **Complex regional power distribution** across 5 major grids
- **Real-time demand-supply fluctuations**
- **Carbon intensity variations** by region
- **Fragmented data sources** (CEA, NPP, NASA, Fuel APIs)

**Challenge:** Energy analysts, policymakers, and researchers lack a unified platform to:
- Monitor real-time power generation and consumption
- Analyze regional stress scores and grid stability
- Track renewable energy trends and capacity growth
- Access historical data with interactive visualizations
- Get AI-powered insights and forecasts

**Solution:** EMERGENCE provides a single, intelligent dashboard that consolidates all energy data with AI-driven analysis, interactive maps, and real-time monitoring capabilities.

---

## ✨ Key Features

### 🗺️ **Interactive Power Map**
- Real-time regional power stress visualization
- State-wise capacity distribution
- Click-to-explore detailed metrics
- Color-coded stress indicators

### 📊 **Comprehensive Analytics**
- **All India Installed Capacity** - Historical trends from 1947
- **Regional Distribution** - Northern, Southern, Eastern, Western, North-Eastern
- **Renewable Energy Breakdown** - Solar, Wind, Hydro, Biomass, Waste-to-Energy
- **State-wise Capacity** - Detailed state-level data
- **Progressive Growth** - Planwise capacity expansion

### 🤖 **Gargi AI Assistant**
- **Default Mode** - General energy market queries
- **Think Mode** - Step-by-step reasoning with planning
- **Web Mode** - Real-time web search integration (Tavily API)
- **Agent Mode** - API-driven data analysis
- Context-aware conversations with memory

### 🔥 **Live Monitoring**
- **Power Plants Status** - Real-time operational data
- **NASA Fire Detection** - Satellite-based activity monitoring
- **Fuel Prices** - Live diesel/petrol prices across India
- **Carbon Intensity** - Regional CO2 emissions tracking

### 🎨 **Storyboard Canvas**
- Drag-and-drop dashboard builder
- Custom widget placement
- Personalized data views
- Export and share layouts

### 🔌 **API Playground**
- Test all available APIs
- View request/response in real-time
- Download JSON responses
- Copy cURL commands

### 🔄 **Real-time Refresh**
- Cache clearing on demand
- Fresh data loading
- Auto-refresh notifications
- 5-second toast messages

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 15.5, React 19, TypeScript 5 |
| **Styling** | Tailwind CSS v4, Shadcn/ui |
| **Backend** | Next.js API Routes, Node.js 20 |
| **AI/LLM** | Groq (LLaMA 3.3 70B), Tavily Search API |
| **Data Sources** | CEA APIs, NPP, NASA FIRMS, Fuel Price API |
| **Deployment** | Docker, Vercel-ready |
| **State Management** | React Hooks, Context API |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Docker (for containerized deployment)
- API Keys (Groq, Tavily, Electricity Maps)

### Local Development

```bash
# Clone repository
git clone https://github.com/yourusername/energy-dashboard.git
cd energy-dashboard

# Install dependencies
npm install

# Create .env.local
cp .env.example .env.local
# Add your API keys

# Run development server
npm run dev

# Open http://localhost:3000
```

### Docker Deployment

```bash
# Build image
docker build -t energy-dashboard:latest .

# Run container
docker run -d \
  --name energy-dashboard \
  -p 3000:3000 \
  --env-file .env.local \
  energy-dashboard:latest

# Access at http://localhost:3000
```

📖 **Full deployment guide:** [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 🔑 Environment Variables

Create `.env.local` with:

```env
# Groq AI API Key
NEXT_PUBLIC_GROQ_API_KEY=your_groq_api_key

# Tavily Search API Key
NEXT_PUBLIC_TAVILY_API_KEY=your_tavily_api_key

# Electricity Maps API Key
ELECTRICITY_MAP_API_KEY=your_electricity_maps_key
```

---

## 📊 Data Sources

| Source | Description | Update Frequency |
|--------|-------------|------------------|
| **CEA APIs** | Central Electricity Authority - Official capacity data | Monthly |
| **NPP** | National Power Portal - Real-time generation | Live |
| **NASA FIRMS** | Fire Information for Resource Management System | Daily |
| **Fuel Price API** | Live diesel/petrol prices across India | Daily |
| **Electricity Maps** | Carbon intensity by region | Hourly |

---

## 🎨 Screenshots

### Power Overview Dashboard
![Dashboard](./docs/screenshots/dashboard.png)

### Gargi AI Assistant
![AI Chat](./docs/screenshots/ai-chat.png)

### Capacity Analytics
![Analytics](./docs/screenshots/analytics.png)

---

## 🔮 Vision

**EMERGENCE** aims to become the **go-to platform** for:
- 🏛️ **Policymakers** - Data-driven energy policy decisions
- 📈 **Analysts** - Market research and forecasting
- 🏢 **Energy Companies** - Competitive intelligence
- 🎓 **Researchers** - Academic studies and publications
- 💼 **Investors** - Due diligence and opportunity scouting

**Long-term Goal:** Build an open-source, community-driven energy intelligence ecosystem for India and beyond.

---

## 🚧 Future Enhancements

### Phase 1 (Q1 2025)
- [ ] Real-time WebSocket data streaming
- [ ] Advanced forecasting models (LSTM, Prophet)
- [ ] Mobile app (React Native)
- [ ] User authentication and saved dashboards
- [ ] Export reports (PDF, Excel)

### Phase 2 (Q2 2025)
- [ ] Multi-language support (Hindi, regional languages)
- [ ] District-level granular data
- [ ] DISCOM financial health tracking
- [ ] Grid frequency and voltage monitoring
- [ ] Renewable energy certificate (REC) tracking

### Phase 3 (Q3 2025)
- [ ] Machine learning anomaly detection
- [ ] Predictive maintenance for power plants
- [ ] Energy trading insights
- [ ] Integration with smart meters
- [ ] Blockchain-based data verification

### Phase 4 (Q4 2025)
- [ ] Global expansion (ASEAN, Africa)
- [ ] Carbon credit marketplace integration
- [ ] IoT device connectivity
- [ ] Edge computing for real-time processing
- [ ] Open API for third-party developers

---

## 🤝 Contributing

We welcome contributions from the community! Here's how to get started:

### Contribution Workflow

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/energy-dashboard.git
   cd energy-dashboard
   ```

2. **Create a feature branch**
   ```bash
   # For new features
   git checkout -b feat/your-feature-name
   
   # For bug fixes
   git checkout -b fix/bug-description
   
   # For maintenance tasks
   git checkout -b chore/task-description
   ```

3. **Make your changes**
   - Write clean, documented code
   - Follow existing code style
   - Add tests if applicable

4. **Commit with conventional commits**
   ```bash
   git commit -m "feat: add renewable energy forecasting"
   git commit -m "fix: resolve map rendering issue"
   git commit -m "chore: update dependencies"
   ```

5. **Push to your fork**
   ```bash
   git push origin feat/your-feature-name
   ```

6. **Create Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill in PR template with:
     - Description of changes
     - Screenshots (if UI changes)
     - Testing steps
     - Related issues

7. **PR Review Process**
   - ✅ **2 approvals required** for merge
   - Code review by maintainers
   - CI/CD checks must pass
   - Address review comments
   - Squash and merge to main

### Branch Naming Convention

- `feat/` - New features
- `fix/` - Bug fixes
- `chore/` - Maintenance tasks
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Test additions/updates

### Code Style

- Use TypeScript for type safety
- Follow ESLint rules
- Use Prettier for formatting
- Write meaningful commit messages
- Add comments for complex logic

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](./LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Yogesh Kumar Jha

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👨‍💻 Author & Main Contributor

<p align="center">
  <img src="https://avatars.githubusercontent.com/u/107938005?v=4" width="100" height="100" style="border-radius:50%;" alt="Yogesh Kumar Jha"/>
</p>

<p align="center">
  <strong>Yogesh Kumar Jha</strong><br/>
  AI Engineer • Full-Stack Developer • Energy Tech Enthusiast
</p>

<p align="center">
  <a href="https://github.com/yogeshjha06">
    <img src="https://img.shields.io/badge/GitHub-yogeshjha06-181717?style=for-the-badge&logo=github"/>
  </a>
  <a href="https://www.linkedin.com/in/yogeshjha06/">
    <img src="https://img.shields.io/badge/LinkedIn-yogeshjha06-0A66C2?style=for-the-badge&logo=linkedin"/>
  </a>
  <a href="mailto:yogeshjha0707@gmail.com">
    <img src="https://img.shields.io/badge/Email-yogeshjha0707-EA4335?style=for-the-badge&logo=gmail"/>
  </a>
</p>

<p align="center">
  <a href="https://buymeacoffee.com/yogeshjha06">
    <img src="https://img.shields.io/badge/Buy%20Me%20A%20Coffee-Support-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black"/>
  </a>
</p>

---

## 🙏 Acknowledgments

- **Central Electricity Authority (CEA)** - For open data APIs
- **National Power Portal (NPP)** - For real-time generation data
- **NASA FIRMS** - For satellite fire detection data
- **Groq** - For lightning-fast LLM inference
- **Tavily** - For intelligent web search
- **Vercel** - For seamless deployment
- **Open Source Community** - For amazing tools and libraries

---

## 📞 Support & Contact

- 🐛 **Report Bugs:** [GitHub Issues](https://github.com/yourusername/energy-dashboard/issues)
- 💡 **Feature Requests:** [GitHub Discussions](https://github.com/yourusername/energy-dashboard/discussions)
- 📧 **Email:** yogeshjha0707@gmail.com
- 💬 **LinkedIn:** [Yogesh Jha](https://www.linkedin.com/in/yogeshjha06/)

---

## ⭐ Star History

If you find this project useful, please consider giving it a ⭐ on GitHub!

---

## 📈 Project Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/energy-dashboard?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/energy-dashboard?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/yourusername/energy-dashboard?style=social)

---

<p align="center">
  <strong>Made with ❤️ in India 🇮🇳</strong><br/>
  <sub>Powering the future of energy intelligence</sub>
</p>

<p align="center">
  <sub>© 2025 Yogesh Kumar Jha. All rights reserved.</sub>
</p>
