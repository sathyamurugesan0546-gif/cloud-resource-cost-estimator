# ☁️ Cloud Cost Estimator

A Full Stack Web Application that helps users estimate monthly cloud infrastructure costs based on selected AWS resources such as EC2, S3, and RDS. The application provides real-time cost calculations, estimate management, dashboard analytics, PDF export functionality, and dark/light mode support.

---

## 🚀 Features

### 📊 Dashboard
- View total saved estimates
- View average monthly cost
- Recent calculation history
- Cost distribution chart using Chart.js

### 💰 Cost Calculator
- Calculate EC2 instance costs
- Calculate S3 storage costs
- Calculate RDS database costs
- Real-time total cost estimation
- Cost breakdown visualization

### 📁 Estimate Management
- Save estimates to MySQL database
- View saved estimates
- Search estimates by project name and date
- Delete estimates
- Detailed estimate view in modal popup

### 📄 PDF Export
- Export cost estimates as PDF reports
- Downloadable estimate summaries

### 🎨 UI Features
- Responsive design
- Dark Mode / Light Mode toggle
- Modern dashboard interface
- Interactive charts

---

## 🛠️ Tech Stack

### Backend
- Java 21+
- Spring Boot 3
- Spring Data JPA
- Hibernate
- MySQL

### Frontend
- HTML5
- CSS3
- JavaScript (ES6)

### Libraries
- Chart.js
- jsPDF

### Database
- MySQL

---

## 📂 Project Structure

```text
src
├── main
│   ├── java
│   │   └── com.example.cloudestimator
│   │       ├── controller
│   │       ├── dto
│   │       ├── entity
│   │       ├── exception
│   │       ├── repository
│   │       ├── service
│   │       └── CloudEstimatorApplication.java
│   │
│   └── resources
│       ├── static
│       │   ├── css
│       │   ├── js
│       │   ├── index.html
│       │   ├── calculator.html
│       │   └── history.html
│       │
│       └── application.properties
```

---

## ⚙️ Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE cloud_estimator;
```

Update the database configuration in:

```properties
src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/cloud_estimator
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

## ▶️ Running the Application

### Clone Repository

```bash
git clone https://github.com/your-username/cloud-cost-estimator.git
cd cloud-cost-estimator
```

### Run Spring Boot Application

```bash
./mvnw spring-boot:run
```

or on Windows:

```bash
mvnw.cmd spring-boot:run
```

---

## 🌐 Access Application

Open browser:

```text
http://localhost:8080
```

Pages:

```text
Dashboard
http://localhost:8080/index.html

Cost Calculator
http://localhost:8080/calculator.html

Estimate History
http://localhost:8080/history.html
```

---

## 📡 REST API Endpoints

### Create Estimate

```http
POST /api/estimates
```

### Get All Estimates

```http
GET /api/estimates
```

### Get Estimate By ID

```http
GET /api/estimates/{id}
```

### Delete Estimate

```http
DELETE /api/estimates/{id}
```

### Search Estimates

```http
GET /api/estimates/search
```

Parameters:

```text
projectName
date
```

---

## 📈 Cost Calculation Logic

### EC2 Pricing

| Instance Type | Cost/Hour |
|--------------|-----------|
| t2.micro | $0.0116 |
| t2.small | $0.023 |
| t3.medium | $0.0416 |
| t3.large | $0.0832 |

### S3 Pricing

```text
$0.023 per GB
```

### RDS Pricing

| Instance Type | Cost/Hour |
|--------------|-----------|
| db.t3.micro | $0.017 |
| db.t3.small | $0.034 |

---

## 📷 Screenshots
- Dashboard
- Cost Calculator form
- Calculation Result
- Estimate History
- View Estimate Modal
- MySQL Database Records

---

### Dashboard
- Cost overview
- Analytics chart
- Recent estimates

### Cost Calculator
- Resource selection
- Cost estimation
- PDF export

### Estimate History
- Search functionality
- View details
- Delete estimates

### Database Records
- MySQL persistence

---

## 🎯 Learning Outcomes

This project demonstrates:

- Spring Boot Development
- REST API Design
- MySQL Database Integration
- JPA/Hibernate ORM
- Full Stack Development
- CRUD Operations
- Data Validation
- Dashboard Analytics
- Chart Integration
- PDF Generation

---

## 👨‍💻 Author

**Sathya Murugesan**

Final Year Computer Science Engineering Student

Interested in:
- Cloud Computing
- AWS
- Backend Development
- Full Stack Development

---

## 📜 License

This project is developed for educational and portfolio purposes.