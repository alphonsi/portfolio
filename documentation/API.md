# API AND HTTP INTERFACE DOCUMENTATION

**Project:** Personal Portfolio Website  
**Version:** 1.0  
**Status:** Initial Specification

## 1. Introduction

This document describes the HTTP routes, request methods, parameters, authentication requirements and responses used by the Portfolio Website.

The application uses traditional Django server-side rendering. It does not initially implement a separate REST API or Django REST Framework.

## 2. Authentication Endpoints

| Method | Endpoint       | Description                | Access        |
| ------ | -------------- | -------------------------- | ------------- |
| GET    | /admin/login/  | Display login form         | Public        |
| POST   | /admin/login/  | Authenticate administrator | Public        |
| POST   | /admin/logout/ | Log out administrator      | Authenticated |

### Login Parameters

| Parameter | Type   | Required |
| --------- | ------ | -------- |
| username  | String | Yes      |
| password  | String | Yes      |

## 3. Public Website Endpoints

| Method | Endpoint          | Description             |
| ------ | ----------------- | ----------------------- |
| GET    | /                 | Homepage                |
| GET    | /about/           | Developer information   |
| GET    | /projects/        | List published projects |
| GET    | /projects/<slug>/ | Project details         |
| GET    | /contact/         | Contact form            |
| POST   | /contact/         | Submit contact message  |

### Project Search Parameters

| Parameter | Description                 |
| --------- | --------------------------- |
| q         | Search query                |
| category  | Category identifier or slug |
| page      | Pagination page             |

## 4. Product Management Endpoints

All endpoints require administrator authentication and appropriate permissions.

| Method | Endpoint                         | Description           |
| ------ | -------------------------------- | --------------------- |
| GET    | /dashboard/products/             | List products         |
| GET    | /dashboard/products/add/         | Display creation form |
| POST   | /dashboard/products/add/         | Create product        |
| GET    | /dashboard/products/<id>/edit/   | Display edit form     |
| POST   | /dashboard/products/<id>/edit/   | Update product        |
| POST   | /dashboard/products/<id>/delete/ | Delete product        |

### Product Parameters

| Parameter     | Type    | Required |
| ------------- | ------- | -------- |
| title         | String  | Yes      |
| category      | Integer | Yes      |
| description   | Text    | Yes      |
| technologies  | Text    | No       |
| github_url    | URL     | No       |
| live_demo_url | URL     | No       |
| featured      | Boolean | No       |
| status        | String  | Yes      |
| images        | File    | No       |

## 5. Category Management Endpoints

| Method | Endpoint                           | Description           |
| ------ | ---------------------------------- | --------------------- |
| GET    | /dashboard/categories/             | List categories       |
| GET    | /dashboard/categories/add/         | Display creation form |
| POST   | /dashboard/categories/add/         | Create category       |
| GET    | /dashboard/categories/<id>/edit/   | Display edit form     |
| POST   | /dashboard/categories/<id>/edit/   | Update category       |
| POST   | /dashboard/categories/<id>/delete/ | Delete category       |

## 6. Contact Management Endpoints

| Method | Endpoint                         | Description          |
| ------ | -------------------------------- | -------------------- |
| GET    | /dashboard/messages/             | List messages        |
| GET    | /dashboard/messages/<id>/        | View message         |
| POST   | /dashboard/messages/<id>/read/   | Mark message as read |
| POST   | /dashboard/messages/<id>/delete/ | Delete message       |

### Contact Form Parameters

| Parameter | Type   | Required |
| --------- | ------ | -------- |
| name      | String | Yes      |
| email     | Email  | Yes      |
| subject   | String | Yes      |
| message   | Text   | Yes      |

## 7. HTTP Status Codes

| Code | Description           |
| ---- | --------------------- |
| 200  | Request successful    |
| 302  | Redirect              |
| 400  | Bad request           |
| 403  | Forbidden             |
| 404  | Resource not found    |
| 405  | Method not allowed    |
| 500  | Internal server error |

## 8. Security Requirements

- Protect administrative endpoints using Django authentication and permissions.
- Apply CSRF protection to state-changing requests.
- Validate submitted information server-side.
- Use Django ORM to prevent SQL injection.
- Apply safe output escaping.
- Validate uploaded images.
- Never expose sensitive server errors.

## 9. API Architecture Notes

The initial implementation returns HTML responses rather than JSON.

If a separate REST API becomes necessary in the future, it will be introduced as a separately documented feature with versioning, JSON schemas, authentication, pagination and API-specific tests.

## 10. Documentation Maintenance

All endpoint specifications must be updated whenever Django URL configurations or application behavior changes.
