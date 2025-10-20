## Hello, welcome to Node.js application — nodejs-demo-app 👋

This is a tiny, production-friendly demo that serves a single endpoint returning the message: "Hello from nodejs-demo-app".

### What you get
- **Node 18 runtime**: modern JS features and long-term support
- **Simple HTTP server**: minimal code, easy to extend
- **Smoke test**: quick validation with an HTTP 200 check
- **Dockerfile**: lightweight image with `node:18-alpine`
- **GitHub Actions**: CI that tests, builds, and pushes a Docker image

---

## Run locally

```bash
npm install
npm start
# -> Server listening on http://localhost:3000
# -> Visit http://localhost:3000 to see: "Hello from nodejs-demo-app"
```

### Run the smoke test locally
```bash
npm test
# -> Exits 0 when the server at http://localhost:3000 responds with HTTP 200
```

---

## Run with Docker

```bash
docker build -t demo .
docker run -p 3000:3000 demo
# -> Open http://localhost:3000
```

> Tip: Use `-d` to run the container detached: `docker run -d -p 3000:3000 demo`

---

## CI/CD with GitHub Actions ➜ DockerHub

The workflow in `.github/workflows/main.yml` runs on every push to `main`:

1. **Checkout** the repo
2. **Setup Node 18**
3. **Install dependencies** with `npm ci`
4. **Launch app in background** ➜ `curl` health check ➜ `npm test` ➜ stop app
5. **Login to DockerHub** using repo secrets
6. **Build and push** the image as `DOCKERHUB_USERNAME/nodejs-demo-app:latest`

### Configure DockerHub credentials
- **In GitHub** ➜ go to your repository ➜ Settings ➜ Secrets and variables ➜ Actions
- Add these repository secrets:
  - **`DOCKERHUB_USERNAME`**: your DockerHub username
  - **`DOCKERHUB_TOKEN`**: a DockerHub access token or password

After pushing to `main`, the workflow will publish the image to DockerHub.

---

## Project layout

```
nodejs-demo-app/
├── package.json
├── package-lock.json
├── index.js
├── test.js
├── Dockerfile
├── .github/
│   └── workflows/
│       └── main.yml
└── README.md
```

Enjoy exploring and extending this "hello, welcome to nodejs application" demo! 🚀


