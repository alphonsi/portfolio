PHASE 6: SYSTEM SECURITY REQUIREMENTS
Now we'll define how to protect our Portfolio Website against common security threats.

Since we're using Django and PostgreSQL, we'll take advantage of Django's built-in security features while implementing additional protections.

1. Authentication Security
   We need to protect the administrator dashboard.

Requirements:

- Use Django's authentication system.
- Store passwords using Django's password hashing mechanisms.
- Restrict dashboard access to authenticated administrators.
- Implement logout functionality.
- Use secure session management.
- Prevent unauthorized users from accessing administrative pages.
- Enforce strong passwords.
  Implementation:

We'll use:

- django.contrib.auth
- @login_required
- @user_passes_test
- Django sessions.

2. SQL Injection Prevention
   SQL injection occurs when attackers manipulate database queries through malicious input.

We'll use Django ORM instead of constructing SQL queries by concatenating user input.

Example:

# SAFE: Django ORMProduct.objects.filter(title=search_query)

Avoid:

# UNSAFE: SQL string concatenationquery = "SELECT \* FROM products WHERE title = '" + search_query + "'"

Security requirements:

- Use Django ORM.
- Avoid raw SQL where unnecessary.
- Validate user input.
- Use parameterized queries whenever raw SQL is necessary.

3. Cross-Site Scripting (XSS) Protection
   XSS involves injecting malicious scripts into web pages.

We'll implement:

- Django template auto-escaping.
- Input validation.
- Safe handling of user-generated content.
- Avoid unsafe HTML rendering.
- Content Security Policy where appropriate.
Example:
<h3>{{ product.title }}</h3>

Django automatically escapes variable content in templates by default.

Avoid using |safe on untrusted content. 4. Cross-Site Request Forgery (CSRF) Protection
CSRF attacks attempt to trick authenticated users into submitting unwanted requests.

Django provides built-in CSRF protection.

Example:

<form method="POST">
    {% csrf_token %}

    <input type="text" name="title">

    <button type="submit">Save</button>

</form>

Requirements:

- Include CSRF tokens in POST forms.
- Keep Django CSRF middleware enabled.
- Avoid using GET requests for actions that modify data.

5. File Upload Security
   Our website will allow administrators to upload product images.

Uploaded files can introduce security risks if not handled properly.

Requirements:

- Accept only approved image formats.
- Validate file extensions and actual image content.
- Limit upload file sizes.
- Generate safe filenames.
- Prevent uploaded files from being executed as programs.
- Restrict uploads to authorized administrators.
  We'll initially support:
- JPG
- JPEG
- PNG
- WEBP

6. Database Security
   PostgreSQL will store our application information.

Security requirements:

1. Use a dedicated database account.
2. Use a strong database password.
3. Restrict database access.
4. Never expose database credentials in source code.
5. Store credentials in environment variables.
6. Perform regular database backups.
7. Use encrypted connections in production where supported.
   Example environment configuration:
   DB_NAME=portfolio_db
   DB_USER=portfolio_user
   DB_PASSWORD=your_secure_password
   DB_HOST=localhost
   DB_PORT=5432

We will use a .env file locally and exclude it from Git. 7. Environment Security
Sensitive configuration should not be committed to GitHub.

We'll configure:
DEBUG = False

For production, we'll also configure:
ALLOWED_HOSTS = [ "yourdomain.com",]

Additional requirements:

- Keep SECRET_KEY outside source code.
- Configure secure cookies.
- Use HTTPS.
- Keep Django and dependencies updated.
- Disable debug mode in production.

8. Contact Form Security
   Visitors will submit messages through the contact form.

We'll implement:

- Server-side validation.
- Email validation.
- Message length restrictions.
- CSRF protection.
- Spam prevention.
- Rate limiting.
  We should also avoid exposing private administrator information through error messages.

9. Authorization and Access Control
   Authentication answers:

Who are you?

Authorization answers:

What are you allowed to do?

We'll implement the following permissions:
Action Visitor Administrator
View homepage Yes Yes
View published products Yes Yes
View draft products No Yes
Add products No Yes
Edit products No Yes
Delete products No Yes
View contact messages No Yes
Mark messages as read No Yes

We'll enforce these permissions on the backend, not just by hiding dashboard buttons. 10. Security Testing Requirements
We'll test the application against common vulnerabilities.
ID Test Expected Result
ST-01 Access dashboard without login Access denied or redirected
ST-02 Submit invalid credentials Login rejected
ST-03 Submit malicious SQL input No SQL injection
ST-04 Submit HTML/script input Output safely escaped
ST-05 Submit form without CSRF token Request rejected
ST-06 Upload unsupported file Upload rejected
ST-07 Access draft product publicly Product unavailable
ST-08 Modify product as visitor Access denied
ST-09 Access database without credentials Access denied
ST-10 Check production configuration Debug disabled

These tests will help us identify weaknesses before deployment. 11. Security Summary
Our security architecture will include:
Security Area Implementation
Authentication Django Auth
Authorization Django permissions
Password Security Django password hashing
SQL Injection Django ORM
XSS Template auto-escaping
CSRF Django CSRF middleware
File Uploads Image validation
Database PostgreSQL access controls
Configuration Environment variables
Production HTTPS and secure cookies
Spam Prevention Rate limiting

12. Project Planning Progress
    We've completed the following planning stages:
    Phase Description Status
    1 Requirements Specification Completed
    2 System Architecture Completed
    3 Database Design Completed
    4 UI/UX Design Completed
    5 System Workflow Design Completed
    6 Security Requirements Completed
    7 Implementation Planning Next
