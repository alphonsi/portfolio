# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

## Project Name: Personal Developer Portfolio and Product Showcase System

**Version:** 1.0  
**Status:** Initial Requirements Specification  
**Document Type:** Software Requirements Specification

---

# 1. INTRODUCTION

## 1.1 Purpose

The purpose of this project is to develop a dynamic, responsive and secure personal portfolio website that showcases the developer's professional identity, technical skills, software development projects, digital products, physical products and services.

The system will provide a public-facing website where visitors can explore the developer's work and a management interface through which authorized administrators can manage website content.

The system will also provide communication facilities that allow visitors to submit inquiries.

## 1.2 Project Scope

The system will consist of two major components:

1. Public Portfolio Website.
2. Administrative Management System.

The public website will present information about the developer and their work.

The administrative system will allow authorized users to manage content without manually modifying source code.

## 1.3 Objectives

The primary objectives are:

- Establish a professional online presence.
- Showcase completed software projects.
- Display digital and physical products.
- Present technical skills and expertise.
- Advertise available development services.
- Provide a communication channel for potential clients.
- Allow administrators to manage website content.
- Provide a responsive experience across different devices.
- Implement appropriate security controls.
- Provide an architecture that supports future expansion.

## 1.4 Intended Users

The system will serve the following users:

| User                | Description                                    |
| ------------------- | ---------------------------------------------- |
| Website Visitor     | Explores the portfolio and available products. |
| Potential Client    | Reviews services and submits inquiries.        |
| Administrator       | Manages website content and configurations.    |
| Super Administrator | Has full administrative privileges.            |

---

# 2. OVERALL SYSTEM DESCRIPTION

## 2.1 Product Perspective

The system will operate as a client-server web application.

The frontend will communicate with the backend through RESTful APIs.

The backend will process requests, enforce business rules and interact with the PostgreSQL database.

## 2.2 Technology Stack

| Component              | Technology            |
| ---------------------- | --------------------- |
| Frontend Structure     | HTML5                 |
| Styling                | CSS3                  |
| CSS Framework          | Bootstrap 5           |
| Frontend Functionality | JavaScript            |
| Backend Language       | Python                |
| Backend Framework      | Django                |
| API Framework          | Django REST Framework |
| Database               | PostgreSQL            |
| ORM                    | Django ORM            |
| API Communication      | Fetch API             |
| Version Control        | Git                   |
| Repository Hosting     | GitHub                |
| API Testing            | Postman               |
| Security Testing       | OWASP ZAP             |

## 2.3 Operating Environment

The system should support:

- Windows, Linux and macOS development environments.
- Modern web browsers.
- Desktop computers.
- Tablets.
- Smartphones.
- A server environment capable of running Django and PostgreSQL.

---

# 3. FUNCTIONAL REQUIREMENTS

Functional requirements describe what the system must do.

## 3.1 Homepage Management

**FR-001:** The system shall display a professional homepage.

**FR-002:** The homepage shall display the developer's name and professional introduction.

**FR-003:** The homepage shall display featured projects.

**FR-004:** The homepage shall display selected products.

**FR-005:** The homepage shall provide navigation to other website sections.

**FR-006:** The homepage shall display contact and social media links.

**FR-007:** Administrators shall be able to update homepage content.

## 3.2 About Me Module

**FR-008:** The system shall provide an About Me page.

**FR-009:** The page shall display the developer's biography.

**FR-010:** The page shall display professional background and experience.

**FR-011:** The page shall display educational information where provided.

**FR-012:** The page shall display the developer's profile image.

**FR-013:** Administrators shall be able to update profile information.

## 3.3 Skills Management

**FR-014:** The system shall display the developer's technical skills.

**FR-015:** Skills shall be grouped into relevant categories.

Examples:

- Programming Languages.
- Frontend Technologies.
- Backend Technologies.
- Databases.
- Development Tools.
- Frameworks.

**FR-016:** Administrators shall be able to add, edit and delete skills.

**FR-017:** Administrators shall be able to specify skill names, descriptions and associated categories.

## 3.4 Projects Management

**FR-018:** The system shall display completed software projects.

**FR-019:** Each project shall contain:

- Project title.
- Description.
- Project image or screenshots.
- Technologies used.
- Project category.
- Development status.
- Project completion date, where applicable.
- Source code repository link, where available.
- Live demonstration link, where available.

**FR-020:** Visitors shall be able to view individual project details.

**FR-021:** Visitors shall be able to search projects.

**FR-022:** Visitors shall be able to filter projects by category.

**FR-023:** Administrators shall be able to create projects.

**FR-024:** Administrators shall be able to update projects.

**FR-025:** Administrators shall be able to delete projects.

**FR-026:** Administrators shall be able to upload project images.

**FR-027:** Administrators shall be able to feature selected projects on the homepage.

## 3.5 Products
