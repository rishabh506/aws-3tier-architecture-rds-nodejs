# AWS 3-Tier Architecture Project

## Overview

This project demonstrates a secure and scalable 3-Tier Architecture deployed on AWS using Free Tier services.

The architecture separates the application into three independent layers:

1. Web Tier (Public Subnet)
2. Application Tier (Private Subnet)
3. Database Tier (Amazon RDS MySQL)

The goal is to improve security, maintainability, and scalability by isolating each tier and controlling communication using Security Groups.

---

## Architecture Diagram

```
Internet
    │
    ▼
+------------------+
|    Web Tier      |
| EC2 + Nginx      |
| Public Subnet    |
+------------------+
          │
          ▼
+------------------+
|    App Tier      |
| Node.js + PM2    |
| Private Subnet   |
+------------------+
          │
          ▼
+------------------+
|   Database Tier  |
| Amazon RDS MySQL |
| Private Subnet   |
+------------------+
```

---

## AWS Services Used

- Amazon VPC
- EC2 Instances
- Amazon RDS (MySQL)
- Security Groups
- Internet Gateway
- Route Tables
- Nginx
- Node.js
- PM2

---

## Network Design

### VPC

- CIDR: 10.0.0.0/16

### Public Subnet

- Hosts Web Tier
- Internet accessible

### Private Subnet

- Hosts App Tier
- No public IP assigned

### Database Subnet

- Hosts RDS
- Accessible only from App Tier

---

## Security Group Design

### Web Security Group

Allowed:

- HTTP (80)
- HTTPS (443)
- SSH (22) from trusted IP

### App Security Group

Allowed:

- Port 3000 from Web SG
- SSH from Web SG

### Database Security Group

Allowed:

- MySQL (3306) from App SG only

This Security Group chaining ensures that each layer only trusts the layer directly in front of it.

---

## Application Flow

1. User accesses Web Tier Public IP.
2. Nginx receives the request.
3. Nginx forwards traffic to App Tier private IP.
4. Node.js application processes request.
5. Application queries Amazon RDS.
6. Response is returned to the user.

---

## Reverse Proxy Configuration

```nginx
server {
    listen 80;

    location / {
        proxy_pass http://APP_PRIVATE_IP:3000;
    }
}
```

---

## PM2 Process Management

```bash
pm2 start index.js
pm2 status
pm2 logs
```

PM2 keeps the Node.js application running continuously and automatically restarts it if it crashes.

---

## Database Connectivity

Environment Variables:

```env
DB_HOST=RDS_ENDPOINT
DB_USER=username
DB_PASSWORD=password
DB_NAME=database_name
```

Application successfully connects to Amazon RDS and executes queries.

Example Output:

```text
DB says the time is:
Tue Jun 23 2026 08:40:03 GMT+0000
```

---

## Project Screenshots

### Web Tier

![Web Tier](screenshots/web-tier.png)

### RDS Database

![RDS](screenshots/rds.png)

### PM2 Logs

![PM2](screenshots/pm2.png)

### Database Connection Test

![DB Test](screenshots/db-test.png)

---

## Challenges Faced

### Issue 1

App Tier could not connect to RDS.

Solution:

- Verified Security Group rules
- Allowed MySQL port 3306 from App Security Group

### Issue 2

Unable to access App Tier directly.

Solution:

- Used SSH Jump Host through Web Tier

```bash
ssh -J ubuntu@WEB_PUBLIC_IP ubuntu@APP_PRIVATE_IP
```

### Issue 3

Nginx was not forwarding traffic.

Solution:

- Updated proxy_pass configuration
- Restarted Nginx

```bash
sudo systemctl restart nginx
```

---

## Production Improvements

If this were deployed in production, I would:

- Add an Application Load Balancer
- Use Auto Scaling Groups
- Add a NAT Gateway
- Use AWS Secrets Manager
- Enable CloudWatch Monitoring
- Add AWS WAF
- Deploy across multiple Availability Zones
- Use Route 53 and HTTPS certificates

---

## Key Learnings

- VPC Design
- Public vs Private Subnets
- Security Group Chaining
- Bastion Host Pattern
- Reverse Proxy Configuration
- RDS Connectivity
- PM2 Process Management
- 3-Tier Cloud Architecture

---

## Author

Rishabh Agarwal

BCA (Cloud Computing)
JECRC University, Jaipur

LinkedIn:
[(https://www.linkedin.com/in/rishabh-agarwal-a70384321/)]

GitHub:
[(https://github.com/rishabh506/aws-3tier-architecture-rds-nodejs)]