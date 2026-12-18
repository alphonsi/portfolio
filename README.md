# PERSONAL PORTFOLIO WEBSITE

A dynamic personal portfolio website built using Django and PostgreSQL. The system allows a developer to showcase projects, technical skills and professional information.

## 1. Features

### Public Website

- Homepage.
- About page.
- Project listing.
- Project details.
- Project search.
- Category filtering.
- Contact form.

### Administrator Dashboard

- Secure authentication.
- Project management.
- Category management.
- Image uploads.
- Draft and publishing management.
- Contact message management.

## 2. Technology Stack

| Technology  | Purpose              |
| ----------- | -------------------- |
| Python      | Programming language |
| Django      | Backend framework    |
| PostgreSQL  | Database             |
| Django ORM  | Database interaction |
| HTML5       | Page structure       |
| CSS3        | Styling              |
| JavaScript  | Interactivity        |
| Bootstrap 5 | Responsive styling   |
| Git         | Version control      |

## 3. Project Structure

```text
portfolio/
│
├── apps/
│   ├── accounts/
│   ├── categories/
│   ├── products/
│   └── contacts/
│
├── config/
│
├── docs/
│   ├── SRDD.md
│   ├── API_DOCUMENTATION.md
│   ├── TEST_DOCUMENTATION.md
│   └── USER_MANUAL.md
│
├── templates/
│
├── static/
│   ├── css/
│   ├── js/
│   └── images/
│
├── media/
│
├── .env
├── .gitignore
├── manage.py
└── requirements.txt
```

## 4. Requirements

Before installing the project, ensure that you have:

- Python installed.
- PostgreSQL installed.
- Git installed.
- A code editor.
- A modern web browser.

## 5. Installation

### Step 1: Clone the Repository

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd portfolio
```

### Step 2: Create Virtual Environment

```bash
python -m venv venv
```

Activate on Windows:

```bash
venv\Scripts\activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root.

Example:

```env
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DB_NAME=portfolio_db
DB_USER=portfolio_user
DB_PASSWORD=your-password
DB_HOST=localhost
DB_PORT=5432
```

Use the exact environment-variable names expected by the project's Django settings.

Never commit the real `.env` file.

### Step 5: Configure PostgreSQL

Create the database:

```sql
CREATE DATABASE portfolio_db;
```

Create a dedicated database user and grant the necessary privileges.

Configure the database connection in Django settings.

### Step 6: Apply Migrations

```bash
python manage.py migrate
```

### Step 7: Create Administrator

```bash
python manage.py createsuperuser
```

### Step 8: Run Development Server

```bash
python manage.py runserver
```

Open:

```text
http://127.0.0.1:8000/
```

## 6. Running Tests

Execute:

```bash
python manage.py test
```

## 7. Security

- Never commit database credentials.
- Keep SECRET_KEY private.
- Disable DEBUG in production.
- Use HTTPS in production.
- Validate uploaded files.
- Apply authentication and authorization.
- Keep dependencies updated.

## 8. Documentation

The project documentation is available in the `docs/` directory.

| Document              | Description                             |
| --------------------- | --------------------------------------- |
| SRDD.md               | Requirements and system design          |
| API_DOCUMENTATION.md  | HTTP routes and interface specification |
| TEST_DOCUMENTATION.md | Testing strategy and test cases         |
| USER_MANUAL.md        | Instructions for using the application  |

## 9. Project Status

**Current stage:** Planning and documentation.

Development, testing and deployment will follow the approved implementation plan.

## 10. License

A project license has not yet been selected.
