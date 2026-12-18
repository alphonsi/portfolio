PHASE 5: SYSTEM WORKFLOW DESIGN
Now we'll define how the different parts of our Portfolio Website operate and communicate.

We'll cover five major workflows.

1. Administrator Authentication Workflow
   This workflow describes how an administrator accesses the dashboard.
   Process
1. Administrator opens the login page.
1. System displays the login form.
1. Administrator enters username and password.
1. Django receives the submitted credentials.
1. Django authentication checks the credentials.
1. If valid, the administrator is redirected to the dashboard.
1. If invalid, an error message is displayed.
   Flowchart
   START
   |
   v
   Open Login Page
   |
   v
   Enter Credentials
   |
   v
   Submit Login Form
   |
   v
   Validate Credentials
   |
   v
   Credentials Valid?
   / \
    YES NO
   | |
   v v
   Dashboard Show Error
   | |
   v |
   END <-------+
   Security considerations:

- Passwords must be hashed.
- Use Django authentication.
- Protect dashboard URLs.
- Implement CSRF protection.
- Use secure sessions.

2. Product Creation Workflow
   This workflow describes how administrators add products.
   Process
1. Administrator logs in.
1. Opens the dashboard.
1. Navigates to Products.
1. Clicks Add Product.
1. Completes the product form.
1. Uploads product images.
1. Selects a category.
1. Chooses whether to save as draft or publish.
1. Django validates the submitted information.
1. Product information is saved in PostgreSQL.
1. Uploaded images are stored in media storage.
1. Administrator receives a success message.
   Flowchart
   START
   |
   v
   Admin Dashboard
   |
   v
   Add Product
   |
   v
   Fill Product Form
   |
   v
   Upload Images
   |
   v
   Validate Data
   |
   v
   Valid?
   / \
    YES NO
   | |
   v v
   Save Show Errors
   |
   v
   PostgreSQL
   |
   v
   Store Images
   |
   v
   Success Message
   |
   v
   END
1. Product Publishing Workflow
   Products will have two states:

- Draft
- Published
  Workflow
  CREATE PRODUCT
  |
  v
  DRAFT
  |
  v
  Admin Reviews Product
  |
  v
  Ready to Publish?
  / \
   YES NO
  | |
  v v
  PUBLISHED REMAIN DRAFT
  |
  v
  Visible on Public Website
  Important business rule:

Visitors can only see products whose status is published.

Draft products remain accessible to authorized administrators. 4. Visitor Browsing Workflow
This describes how visitors interact with the public website.
Homepage

1. Visitor opens the website.
2. Django retrieves published products.
3. Featured products are retrieved.
4. Django renders the homepage.
5. Browser displays the page.
   Browsing Projects
6. Visitor opens the projects page.
7. Django retrieves published products.
8. Products are displayed.
9. Visitor can search for projects.
10. Visitor can filter by category.
11. Visitor selects a project.
12. Django retrieves its details.
13. Project details are displayed.
    Flowchart
    VISITOR
    |
    v
    Open Website
    |
    v
    Homepage
    |
    v
    Browse Projects
    |
    v
    Search / Filter
    |
    v
    Select Project
    |
    v
    Retrieve Details
    |
    v
    Display Project
    |
    v
    END
14. Contact Message Workflow
    This workflow handles inquiries from visitors.
    Process
15. Visitor opens Contact.
16. Completes the contact form.
17. Submits the message.
18. Django validates the information.
19. If valid, the message is saved in PostgreSQL.
20. Visitor receives a confirmation.
21. Administrator can view the message in the dashboard.
22. Administrator can mark the message as read.
    Flowchart
    VISITOR
    |
    v
    Contact Page
    |
    v
    Fill Contact Form
    |
    v
    Submit Message
    |
    v
    Validate Message
    |
    v
    Valid?
    / \
     YES NO
    | |
    v v
    Save Show Errors
    |
    v
    Database
    |
    v
    Confirmation
    |
    v
    Admin Views Message
    |
    v
    Mark as Read
    |
    v
    END
23. System-Wide Request Workflow
    This is how all the components communicate.
    USER
    |
    v
    WEB BROWSER
    |
    v
    DJANGO URLS
    |
    v
    DJANGO VIEWS
    |
    v
    BUSINESS LOGIC
    |
    v
    DJANGO ORM
    |
    v
    POSTGRESQL
    |
    v
    RETURN DATA
    |
    v
    DJANGO TEMPLATES
    |
    v
    HTML RESPONSE
    |
    v
    WEB BROWSER
    |
    v
    DISPLAY TO USER
24. System Business Rules
    These rules will guide implementation.
    ID Business Rule
    BR-01 Only authenticated administrators can access the dashboard.
    BR-02 Only administrators can create products.
    BR-03 Only administrators can edit products.
    BR-04 Only administrators can delete products.
    BR-05 Every product must belong to a category.
    BR-06 Only published products appear publicly.
    BR-07 Products must have unique slugs.
    BR-08 Visitors can submit contact messages without accounts.
    BR-09 Contact messages must be stored in the database.
    BR-10 Administrators can mark messages as read.
25. Workflow Design Summary
    We have now documented:

- Authentication workflow.
- Product creation workflow.
- Product publishing workflow.
- Visitor browsing workflow.
- Contact message workflow.
- Overall system communication.
- Business rules.
  These workflows will serve as our implementation guide.
  Next Phase: Security Requirements
  Before implementation, we'll define how to protect the website, its database, administrator accounts, uploaded files and visitor information.

We'll cover Django security, SQL injection prevention, XSS prevention, CSRF protection, authentication security and file-upload validation.
