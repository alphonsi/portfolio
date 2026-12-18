$root = "portfolio"

# Main directories
$directories = @(
    "frontend/pages",
    "frontend/css/pages",
    "frontend/js/components",
    "frontend/js/pages",
    "frontend/assets/images/profile",
    "frontend/assets/images/projects",
    "frontend/assets/images/products",
    "frontend/assets/images/general",
    "frontend/assets/icons",
    "frontend/assets/fonts",

    "backend/config",
    "backend/apps/accounts",
    "backend/apps/projects",
    "backend/apps/products",
    "backend/apps/services",
    "backend/apps/contact",
    "backend/apps/core",
    "backend/media/projects",
    "backend/media/products",
    "backend/media/profile",
    "backend/static",

    "database",

    "documentation",

    "tests/frontend",
    "tests/backend",
    "tests/security"
)

# Create directories
foreach ($directory in $directories) {
    New-Item -ItemType Directory -Path "$root/$directory" -Force | Out-Null
}

# Frontend files
$files = @(
    "frontend/index.html",

    "frontend/pages/about.html",
    "frontend/pages/projects.html",
    "frontend/pages/project-details.html",
    "frontend/pages/products.html",
    "frontend/pages/product-details.html",
    "frontend/pages/services.html",
    "frontend/pages/contact.html",
    "frontend/pages/404.html",

    "frontend/css/style.css",
    "frontend/css/variables.css",
    "frontend/css/components.css",
    "frontend/css/responsive.css",
    "frontend/css/pages/home.css",
    "frontend/css/pages/projects.css",
    "frontend/css/pages/products.css",

    "frontend/js/main.js",
    "frontend/js/config.js",
    "frontend/js/api.js",
    "frontend/js/components/navbar.js",
    "frontend/js/components/footer.js",
    "frontend/js/components/notifications.js",
    "frontend/js/pages/home.js",
    "frontend/js/pages/projects.js",
    "frontend/js/pages/products.js",
    "frontend/js/pages/contact.js",

    # Backend
    "backend/manage.py",
    "backend/requirements.txt",
    "backend/.env.example",

    "backend/config/__init__.py",
    "backend/config/settings.py",
    "backend/config/urls.py",
    "backend/config/asgi.py",
    "backend/config/wsgi.py",

    # Database
    "database/database_design.sql",

    # Documentation
    "documentation/SRS.md",
    "documentation/system_architecture.md",
    "documentation/database_design.md",
    "documentation/API_documentation.md",
    "documentation/testing_plan.md",
    "documentation/user_manual.md",

    # Root files
    ".gitignore",
    "README.md",
    "LICENSE"
)

# Create files
foreach ($file in $files) {
    $path = Join-Path $root $file
    New-Item -ItemType File -Path $path -Force | Out-Null
}

# Create Django application package files
$apps = @("accounts", "projects", "products", "services", "contact", "core")

foreach ($app in $apps) {
    $appPath = "$root/backend/apps/$app"

    New-Item -ItemType File -Path "$appPath/__init__.py" -Force | Out-Null

    foreach ($file in @("admin.py", "apps.py", "models.py", "serializers.py", "views.py", "urls.py", "tests.py")) {
        New-Item -ItemType File -Path "$appPath/$file" -Force | Out-Null
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host " PROJECT STRUCTURE CREATED SUCCESSFULLY " -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Project location: $((Resolve-Path $root).Path)"