# Fooocus Docker Setup

A complete Docker-based setup for Fooocus AI image generation with dual interfaces: a simple web UI for beginners and a professional REST API for developers.

## ✨ Features

### 🎨 **Dual Interface System**
- **Simple Web UI** (`localhost:3000`): Clean, beginner-friendly interface with optional advanced controls
- **REST API** (`localhost:8888`): Professional API with Swagger documentation
- **Image Gallery** (`localhost:3000/gallery.html`): Browse all generated images organized by date

### 🚀 **Advanced Capabilities**
- **15+ Professional Parameters**: Guidance scale, steps, samplers, schedulers, sharpness, ADM guidance
- **Smart Reset**: One-click return to optimal defaults
- **Date-Organized Storage**: Automatic bucketing by date (`outputs/files/YYYY-MM-DD/`)
- **Cross-Platform PNG**: Fixed base64 handling for Mac/Windows compatibility

### 🔧 **Production Ready**
- **Docker Compose**: Single-command deployment
- **NVIDIA GPU Support**: Hardware acceleration
- **Persistent Storage**: Models and outputs preserved
- **Health Checks**: Container monitoring
- **Environment Configuration**: Secure API key management

## 📋 Prerequisites

- Docker & Docker Compose
- NVIDIA GPU with Docker GPU support (nvidia-docker2)
- 8GB+ free disk space (for models)
- 4GB+ GPU VRAM recommended

## 🚀 Quick Start

1. **Clone and Setup**
   ```bash
   git clone <repository-url>
   cd fooocus-docker
   ```

2. **Configure Environment**
   ```bash
   # Copy and edit environment file
   cp .env.example .env
   # Edit .env and set a secure API key
   ```

3. **Launch System**
   ```bash
   docker-compose up -d
   ```

4. **Wait for Initialization** (first run downloads ~12GB of models)
   ```bash
   docker logs fooocus-api -f
   ```

5. **Access Interfaces**
   - **Simple UI**: http://localhost:3000
   - **API Docs**: http://localhost:8888/docs
   - **Gallery**: http://localhost:3000/gallery.html

## 🏗️ Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Simple UI     │    │   Fooocus API    │    │   Image Storage │
│   (Port 3000)   │───▶│   (Port 8888)    │───▶│   Date Buckets  │
│                 │    │                  │    │   YYYY-MM-DD    │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                        │
         └────────────────────────┘
              Gallery Access
```

## 🎛️ Interface Guide

### Simple UI Features:
- **Basic Controls**: Prompt, negative prompt, style, aspect ratio
- **Advanced Toggle**: Reveal 15+ professional parameters
- **Smart Downloads**: Bucket-organized filenames
- **Reset Function**: One-click return to defaults

### Advanced Parameters:
- **Generation**: Guidance scale (1-20), Steps (1-50), Seed
- **Sampling**: 12 methods (DPM++, Euler, Heun, etc.)
- **Scheduling**: 7 schedulers (Karras, Exponential, DDIM, etc.)
- **Quality**: Sharpness, ADM guidance, refiner controls

### API Features:
- **RESTful Endpoints**: Standard HTTP methods
- **Swagger Documentation**: Interactive API explorer
- **Batch Processing**: Multiple image generation
- **Async Support**: Background processing

## 📁 File Organization

```
fooocus-docker/
├── docker-compose.yml          # Container orchestration
├── .env                        # Environment configuration  
├── wait-for-api.sh            # Container startup helper
├── cloudflare-tunnel-config.yml # Tunnel configuration
├── ui/                        # Web interface
│   ├── Dockerfile
│   ├── package.json
│   ├── server.js             # Express proxy server
│   └── public/
│       ├── index.html        # Main UI
│       └── gallery.html      # Image browser
├── models/                   # AI model storage (auto-created)
└── outputs/                  # Generated images
    └── files/
        └── YYYY-MM-DD/       # Date-organized buckets
```

## 🔒 Security

- **API Key Authentication**: Configurable via `.env`
- **Container Isolation**: No direct host access
- **Environment Variables**: Sensitive data externalized
- **Health Checks**: Service monitoring

## 🌐 Production Deployment

For public access, configure Cloudflare tunnel:

1. **Edit `cloudflare-tunnel-config.yml`**
2. **Set your domain names**
3. **Deploy tunnel**: `cloudflared tunnel run`

Example public URLs:
- Simple UI: `https://fooocus.yourdomain.com`
- API: `https://fooocus-api.yourdomain.com`

## 🛠️ Troubleshooting

### Common Issues:

**UI can't connect to API:**
```bash
docker-compose restart fooocus-ui
```

**Models not downloading:**
```bash
docker logs fooocus-api -f
# Check for download progress
```

**GPU not detected:**
```bash
docker run --rm --gpus all nvidia/cuda:12.0-base-ubuntu20.04 nvidia-smi
```

**Disk space issues:**
```bash
docker system prune -f
```

## 📊 System Requirements

- **Minimum**: 8GB RAM, 4GB VRAM, 20GB disk
- **Recommended**: 16GB RAM, 8GB VRAM, 50GB disk
- **Optimal**: 32GB RAM, 12GB+ VRAM, 100GB disk

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Fooocus](https://github.com/lllyasviel/Fooocus) - Original Fooocus implementation
- [Fooocus-API](https://github.com/konieshadow/fooocus-api) - API backend
- Community contributors and testers

## 📞 Support

- **Issues**: GitHub Issues
- **Discussions**: GitHub Discussions
- **Documentation**: This README and inline comments

---

**Made with ❤️ for the AI art community**
