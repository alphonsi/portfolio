# PORTFOLIO WEBSITE

## Software Requirements and Design Document (SRDD)

**Project Name:** Personal Portfolio Website  
**Backend:** Python – Django  
**Frontend:** HTML5, CSS3, JavaScript, Bootstrap 5  
**Database:** PostgreSQL  
**Database Interaction:** Django ORM  
**Architecture:** Three-Tier Architecture  
**Version:** 1.0

---

# 1. PROJECT OVERVIEW

## 1.1 Introduction

The project involves developing a dynamic, responsive portfolio website that allows an individual developer to showcase projects, demonstrate technical skills and provide visitors with a means of communication.

The website will include a public-facing interface and a secure administrative dashboard.

## 1.2 Project Objectives

- Showcase software development projects.
- Provide detailed information about individual projects.
- Organize projects into categories.
- Allow administrators to manage portfolio content.
- Provide visitors with a contact mechanism.
- Establish a professional online presence.

## 1.3 Project Scope

The system will include:

1. Public portfolio website.
2. Administrator authentication.
3. Product/project management.
4. Category management.
5. Image management.
6. Contact management.
7. Administrative dashboard.

---

# 2. FUNCTIONAL REQUIREMENTS

## 2.1 Authentication

- Administrators must be able to log in.
- Administrators must be able to log out.
- Unauthorized users must not access administrative functionality.
- The system must use Django authentication.

## 2.2 Product Management

Administrators must be able to:

- Create projects.
- View projects.
- Edit projects.
- Delete projects.
- Upload multiple project images.
- Assign categories.
- Mark projects as featured.
- Save projects as drafts.
- Publish projects.

## 2.3 Category Management

Administrators must be able to:

- Create categories.
- View categories.
- Edit categories.
- Delete categories.

## 2.4 Public Website

Visitors must be able to:

- View the homepage.
- View published projects.
- Search projects.
- Filter projects by category.
- View project details.
- View developer information.
- View technical skills.
- Access contact information.

## 2.5 Contact Management

Visitors must be able to submit inquiries.

Administrators must be able to:

- View submitted messages.
- Read message details.
- Mark messages as read.
- Delete messages.

---

# 3. NON-FUNCTIONAL REQUIREMENTS

## 3.1 Performance

- Pages should load efficiently.
- Database queries should be optimized.
- Images should be appropriately optimized.

## 3.2 Usability

- Simple navigation.
- Consistent interface design.
- Clear feedback messages.
- Easy-to-use administrative dashboard.

## 3.3 Responsiveness

The website must support:

- Desktop computers.
- Laptops.
- Tablets.
- Smartphones.

## 3.4 Security

- Authentication and authorization.
- CSRF protection.
- XSS prevention.
- SQL injection prevention.
- Secure file uploads.
- Protected configuration credentials.

## 3.5 Maintainability

- Modular Django applications.
- Separate frontend files.
- Reusable templates.
- Consistent coding conventions.

---

# 4. SYSTEM ARCHITECTURE

The application will use a three-tier architecture.

### Presentation Layer

- HTML
- CSS
- JavaScript
- Bootstrap

### Application Layer

- Python
- Django
- Django ORM

### Database Layer

- PostgreSQL

Django will process requests, communicate with PostgreSQL and render HTML templates.

The application will use traditional server-rendered pages without React or a separate frontend framework.

---

# 5. DATABASE DESIGN

Database name: `portfolio_db`

The initial database will contain five main tables.

### 5.1 User

Django's built-in authentication model.

### 5.2 Category

- id (Primary Key)
- name
- slug
- description
- created_at

### 5.3 Product

- id (Primary Key)
- category_id (Foreign Key)
- title
- slug
- description
- technologies
- github_url
- live_demo_url
- featured
- status
- created_at
- updated_at

### 5.4 ProductImage

- id (Primary Key)
- product_id (Foreign Key)
- image
- alt_text
- is_primary
- uploaded_at

### 5.5 Contact

- id (Primary Key)
- name
- email
- subject
- message
- is_read
- created_at

### Database Relationships

- Category has many Products.
- Product has many ProductImages.
- Contact operates independently.
- User authentication uses Django's built-in user system.

---

# 6. UI/UX DESIGN

## 6.1 Public Pages

| Page            | URL               |
| --------------- | ----------------- |
| Homepage        | /                 |
| About           | /about/           |
| Projects        | /projects/        |
| Project Details | /projects/<slug>/ |
| Contact         | /contact/         |

## 6.2 Administrative Pages

| Page        | URL                      |
| ----------- | ------------------------ |
| Login       | /admin/login/            |
| Dashboard   | /dashboard/              |
| Products    | /dashboard/products/     |
| Add Product | /dashboard/products/add/ |
| Categories  | /dashboard/categories/   |
| Messages    | /dashboard/messages/     |
| Settings    | /dashboard/settings/     |

## 6.3 Design Principles

- Modern and professional appearance.
- Responsive layouts.
- Bootstrap 5 components.
- Consistent typography.
- Reusable interface components.
- Separate CSS and JavaScript files.

---

# 7. SYSTEM WORKFLOWS

The application will support five primary workflows.

1. Administrator authentication.
2. Product creation and management.
3. Product publishing.
4. Visitor project browsing.
5. Visitor contact submission.

Only published projects will be accessible through the public interface.

---

# 8. SECURITY REQUIREMENTS

The system will implement:

| Security Area       | Implementation             |
| ------------------- | -------------------------- |
| Authentication      | Django Authentication      |
| Authorization       | Django Permissions         |
| Password Security   | Django Password Hashing    |
| SQL Injection       | Django ORM                 |
| XSS                 | Template Auto-escaping     |
| CSRF                | CSRF Middleware            |
| File Uploads        | Image Validation           |
| Database Security   | PostgreSQL Access Controls |
| Configuration       | Environment Variables      |
| Production Security | HTTPS                      |

---

# 9. TECHNOLOGY STACK

| Technology  | Purpose                 |
| ----------- | ----------------------- |
| Python      | Programming Language    |
| Django      | Backend Framework       |
| PostgreSQL  | Database                |
| Django ORM  | Database Interaction    |
| HTML5       | Page Structure          |
| CSS3        | Styling                 |
| JavaScript  | Interactivity           |
| Bootstrap 5 | CSS Framework           |
| Git         | Version Control         |
| GitHub      | Repository Hosting      |
| VS Code     | Development Environment |

---

# 10. IMPLEMENTATION PLAN

Development will follow these milestones:

| Milestone | Deliverable                         |
| --------- | ----------------------------------- |
| M1        | Development environment setup       |
| M2        | Django project configuration        |
| M3        | Authentication module               |
| M4        | Category management                 |
| M5        | Product management                  |
| M6        | Public website                      |
| M7        | Contact management                  |
| M8        | Administrative dashboard            |
| M9        | Frontend styling and responsiveness |
| M10       | Testing and security verification   |
| M11       | Production deployment               |

---

# 11. TESTING STRATEGY

Testing will cover:

- Unit testing.
- Integration testing.
- Functional testing.
- Authentication testing.
- Security testing.
- Responsive design testing.
- Database testing.

---

# 12. DEPLOYMENT

The production environment will require:

- Production PostgreSQL database.
- Django production configuration.
- Static file management.
- Media file storage.
- HTTPS.
- Environment variables.
- Database backups.
- Domain configuration.

---

# 13. PROJECT COMPLETION CRITERIA

The project will be considered complete when:

1. Administrators can securely authenticate.
2. Administrators can manage projects.
3. Administrators can manage categories.
4. Project images can be uploaded and displayed.
5. Visitors can browse published projects.
6. Visitors can submit contact messages.
7. Administrators can manage submitted messages.
8. All pages are responsive.
9. Security requirements are implemented.
10. The application is successfully deployed.

---

**DOCUMENT STATUS:** Version 1.0 – Initial Design Approved for Development.
