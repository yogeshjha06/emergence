# 🚀 Production Deployment Guide

## Prerequisites
- Docker installed on your system
- Your `.env.local` file with API keys

## Step 1: Build Docker Image

```bash
docker build -t energy-dashboard:latest .
```

This will create a production-optimized Docker image (~150MB).

## Step 2: Run Container with Environment Variables

### Option A: Using .env.local file
```bash
docker run -d \
  --name energy-dashboard \
  -p 3000:3000 \
  --env-file .env.local \
  energy-dashboard:latest
```

### Option B: Pass environment variables directly
```bash
docker run -d \
  --name energy-dashboard \
  -p 3000:3000 \
  -e NEXT_PUBLIC_GROQ_API_KEY=your_groq_api_key \
  -e NEXT_PUBLIC_TAVILY_API_KEY=your_tavily_api_key \
  -e ELECTRICITY_MAP_API_KEY=your_electricity_maps_key \
  energy-dashboard:latest
```

## Step 3: Access Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Docker Management Commands

### View running containers
```bash
docker ps
```

### View logs
```bash
docker logs energy-dashboard
```

### Follow logs in real-time
```bash
docker logs -f energy-dashboard
```

### Stop container
```bash
docker stop energy-dashboard
```

### Start container
```bash
docker start energy-dashboard
```

### Restart container
```bash
docker restart energy-dashboard
```

### Remove container
```bash
docker rm -f energy-dashboard
```

### Remove image
```bash
docker rmi energy-dashboard:latest
```

## Production Deployment (Cloud)

### Deploy to any VPS/Cloud Server

1. **SSH into your server**
```bash
ssh user@your-server-ip
```

2. **Install Docker** (if not installed)
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
```

3. **Clone or upload your code**
```bash
git clone <your-repo>
cd Energy
```

4. **Create .env.local on server**
```bash
nano .env.local
# Paste your API keys
```

5. **Build and run**
```bash
docker build -t energy-dashboard:latest .
docker run -d \
  --name energy-dashboard \
  -p 80:3000 \
  --restart unless-stopped \
  --env-file .env.local \
  energy-dashboard:latest
```

6. **Access via domain/IP**
```
http://your-server-ip
```

## Docker Image Optimization

The Dockerfile uses:
- ✅ Multi-stage build (reduces image size by 70%)
- ✅ Alpine Linux (minimal base image)
- ✅ Non-root user (security best practice)
- ✅ Standalone output (includes only necessary files)
- ✅ Layer caching (faster rebuilds)

## Troubleshooting

### Container won't start
```bash
docker logs energy-dashboard
```

### Port already in use
```bash
# Use different port
docker run -d -p 8080:3000 --name energy-dashboard energy-dashboard:latest
```

### Rebuild after code changes
```bash
docker rm -f energy-dashboard
docker rmi energy-dashboard:latest
docker build -t energy-dashboard:latest .
docker run -d -p 3000:3000 --env-file .env.local energy-dashboard:latest
```

## Health Check

Check if container is healthy:
```bash
docker exec energy-dashboard wget -q -O- http://localhost:3000 || echo "Not ready"
```

## Environment Variables

Required variables in `.env.local`:
- `NEXT_PUBLIC_GROQ_API_KEY` - Groq AI API key
- `NEXT_PUBLIC_TAVILY_API_KEY` - Tavily search API key
- `ELECTRICITY_MAP_API_KEY` - Electricity Maps API key

## Security Notes

⚠️ **Never commit `.env.local` to Git**
⚠️ **Use secrets management in production** (AWS Secrets Manager, HashiCorp Vault)
⚠️ **Enable HTTPS** with reverse proxy (Nginx, Caddy)
⚠️ **Set up firewall rules** on your server

## Performance

Expected metrics:
- Image size: ~150MB
- Memory usage: ~200MB
- Startup time: ~2-3 seconds
- Response time: <100ms

---

**Made with ❤️ for India Energy Dashboard**
