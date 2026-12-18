DATABASE DESIGN – PORTFOLIO WEBSITE
Now we move to database design. We'll use PostgreSQL as our database and Django ORM to interact with it.

Our goal is to define the database structure before implementing the Django models.

1. Database Overview
   Database name:

portfolio_db

We'll initially have the following tables:
No. Table Description
1 User Stores administrator accounts
2 Category Stores product categories
3 Product Stores product information
4 ProductImage Stores product images
5 Contact Stores visitor inquiries

We'll use Django's built-in authentication system for user management. 2. Table Definitions
A. User Table
We'll use Django's built-in User model.
Field Data Type Description
id BIGINT Primary key
username VARCHAR(150) Username
email VARCHAR(254) Email address
password VARCHAR(128) Hashed password
is_active BOOLEAN Account status
is_staff BOOLEAN Admin access
date_joined TIMESTAMP Registration date

Django manages this table automatically.
B. Category Table
Stores product categories.
Field Data Type Constraints
id BIGINT Primary Key
name VARCHAR(100) NOT NULL, UNIQUE
slug VARCHAR(120) UNIQUE
description TEXT NULL
created_at TIMESTAMP NOT NULL

Examples:

- Web Applications
- Mobile Applications
- Desktop Applications
- Other Projects
  C. Product Table
  This is one of our most important tables.
  Field Data Type Constraints
  id BIGINT Primary Key
  category_id BIGINT Foreign Key
  title VARCHAR(200) NOT NULL
  slug VARCHAR(220) UNIQUE
  description TEXT NOT NULL
  technologies TEXT NULL
  github_url VARCHAR(255) NULL
  live_demo_url VARCHAR(255) NULL
  featured BOOLEAN DEFAULT FALSE
  status VARCHAR(20) DEFAULT 'draft'
  created_at TIMESTAMP NOT NULL
  updated_at TIMESTAMP NOT NULL

The status field will support:

- Draft
- Published
  Only published products will appear publicly.
  D. ProductImage Table
  A product can have multiple images.
  Field Data Type Constraints
  id BIGINT Primary Key
  product_id BIGINT Foreign Key
  image VARCHAR(255) NOT NULL
  alt_text VARCHAR(200) NULL
  is_primary BOOLEAN DEFAULT FALSE
  uploaded_at TIMESTAMP NOT NULL

E. Contact Table
Stores messages submitted by website visitors.
Field Data Type Constraints
id BIGINT Primary Key
name VARCHAR(150) NOT NULL
email VARCHAR(254) NOT NULL
subject VARCHAR(200) NOT NULL
message TEXT NOT NULL
is_read BOOLEAN DEFAULT FALSE
created_at TIMESTAMP NOT NULL

3. Entity Relationship Diagram (ERD)
   Here is how our tables relate.
   +------------------+
   | CATEGORY |
   +------------------+
   | PK id |
   | name |
   | slug |
   | description |
   | created_at |
   +------------------+
   |
   | 1
   |
   | M
   +------------------+
   | PRODUCT |
   +------------------+
   | PK id |
   | FK category_id |
   | title |
   | slug |
   | description |
   | technologies |
   | github_url |
   | live_demo_url |
   | featured |
   | status |
   | created_at |
   | updated_at |
   +------------------+
   |
   | 1
   |
   | M
   +------------------+
   | PRODUCT_IMAGE |
   +------------------+
   | PK id |
   | FK product_id |
   | image |
   | alt_text |
   | is_primary |
   | uploaded_at |
   +------------------+

+------------------+
| USER |
+------------------+
| PK id |
| username |
| email |
| password |
| is_active |
| is_staff |
+------------------+

+------------------+
| CONTACT |
+------------------+
| PK id |
| name |
| email |
| subject |
| message |
| is_read |
| created_at |
+------------------+

Relationship Explanation
Relationship Type
Category → Product One-to-Many
Product → ProductImage One-to-Many
User → Product No explicit relationship in initial design
Contact Independent table

We can later introduce a created_by foreign key if we want to track which administrator created each product. 4. Database Constraints and Rules
We'll enforce the following rules:

1. Every product must belong to a category.
2. Every product must have a unique slug.
3. A category name cannot be duplicated.
4. A product can have multiple images.
5. Deleting a product should delete its associated images.
6. Draft products must not appear on the public website.
7. Visitor messages must be stored even if the visitor doesn't have an account.
8. Database Indexing
   For better performance, we'll index frequently queried fields.
   Table Field Reason
   Product slug Faster product lookup
   Product status Faster published-product filtering
   Product category_id Faster category filtering
   Product featured Faster featured-product filtering
   Contact created_at Faster message sorting

PostgreSQL automatically indexes primary keys and unique constraints. 6. Django ORM Implementation Plan
We'll translate the database design into Django models.

Our models will be organized as follows:
apps/
│
├── accounts/
│ └── Django built-in User
│
├── categories/
│ └── Category
│
├── products/
│ ├── Product
│ └── ProductImage
│
└── contacts/
└── Contact

Django will generate the database tables through migrations.

We won't manually create SQL tables. 7. Database Design Summary
Our initial database consists of five main tables:

- User
- Category
- Product
- ProductImage
- Contact
