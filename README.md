# Lab 8: Phát hành Liên tục (CD) — Docker & Jenkins CD Pipeline

[![Lab 8 CD Verification](https://github.com/tudavid9a-stack/lab8-cd-pipeline/actions/workflows/cd-verify.yml/badge.svg)](https://github.com/tudavid9a-stack/lab8-cd-pipeline/actions/workflows/cd-verify.yml)

## Thông tin Sinh viên
- **Họ và tên:** Lê Anh Tú
- **Lớp:** KTPM K22B
- **MSSV:** DTC235180185
- **GitHub:** https://github.com/tudavid9a-stack

## Kiến trúc Multi-container App (Docker Compose)

```text
Client (:80) ─▶ Nginx (Reverse Proxy) ─▶ Node.js Express App (:3000) ─▶ Redis Cache (:6379)
```

## Cấu trúc thư mục

```text
lab8-cd-pipeline/
├── .github/workflows/cd-verify.yml  # GitHub Actions kiểm thử App, Docker Build & Compose
├── Dockerfile                       # Multi-stage build (node:18-alpine + non-root user + healthcheck)
├── Dockerfile.fat                   # Non-multi-stage build để so sánh kích thước image
├── docker-compose.yml               # Multi-container stack: app + redis + nginx
├── nginx.conf                       # Cấu hình Nginx Reverse Proxy
├── Jenkinsfile                      # Jenkins CD Pipeline 6 stages
├── ho_ten_mssv.txt                  # Thông tin sinh viên
└── app/
    ├── package.json
    ├── server.js                    # Express API (/ và /health)
    └── test.js                      # Unit test endpoints
```

## So sánh CI (Bài 7) vs CD (Bài 8)

| Tiêu chí | CI (Bài 7 — Continuous Integration) | CD (Bài 8 — Continuous Delivery/Deployment) |
|----------|-------------------------------------|---------------------------------------------|
| **Mục đích** | Kiểm tra code có lỗi biên dịch/test/bảo mật không | Đóng gói và đưa ứng dụng chạy tới tay người dùng |
| **Output** | Artifact (`.jar` trên Nexus) + kết quả test/scan | Docker image trên Registry + Container đang chạy |
| **Công cụ** | Maven, JUnit 5, SonarQube, Nexus, Jenkins | Docker, Docker Compose, Docker Hub, Nginx, Jenkins |
| **Câu hỏi trả lời** | "Code có an toàn để merge vào nhánh chính?" | "Ứng dụng có sẵn sàng phát hành lên production?" |
| **Tần suất** | Mỗi lần commit / pull request | Mỗi khi CI pass thành công |
| **Thất bại nghĩa là** | Code có lỗi biên dịch, test fail hoặc bug tĩnh | Quá trình build image, push hoặc deploy container lỗi |

## Hướng dẫn chạy local (khi có Docker Desktop)

1. **Build & test image multi-stage vs không multi-stage:**
   ```bash
   docker build -t devops-lab8-app:1.0 .
   docker build -t devops-lab8-app:fat -f Dockerfile.fat .
   docker images devops-lab8-app
   ```
2. **Chạy Multi-container stack với Docker Compose:**
   ```bash
   docker compose up -d
   docker compose ps
   curl http://localhost/
   curl http://localhost/health
   docker compose down
   ```
3. **Chạy Jenkins CD Pipeline:**
   - Cập nhật `DOCKER_USER` trong `Jenkinsfile` bằng Docker Hub username của bạn.
   - Tạo Credential ID `docker-hub-credentials_1` trong Jenkins.
   - Tạo Pipeline Job `DevOps-Lab8-CD-Pipeline` trỏ tới repo `https://github.com/tudavid9a-stack/lab8-cd-pipeline.git`.
