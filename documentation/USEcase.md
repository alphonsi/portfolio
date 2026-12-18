The purpose of this phase is to identify how different users interact with our portfolio system and what functionality each user can access.

1. Identify System Actors
   An actor is a person or external system that interacts with our application.

We'll have three primary actors.
Actor Description
Visitor Anyone accessing the public portfolio.
Administrator Manages website content.
Super Administrator Has complete administrative privileges.

2. Identify Use Cases

===================================================
A. Visitor Use Cases
Visitors should be able to:

1. View homepage.
2. View developer profile.
3. View technical skills.
4. Browse projects.
5. View project details.
6. Browse products.
7. View product details.
8. Browse services.
9. Search projects.
10. Search products.
11. Filter projects and products.
12. Submit contact messages.
13. Access social media links.

=====================================================
B. Administrator Use Cases
==========================================
Administrators should be able to:

1. Log in.
2. Access dashboard.
3. Manage projects.
4. Manage products.
5. Manage services.
6. Manage technical skills.
7. Manage developer profile.
8. Manage contact messages.
9. Upload images.
10. Publish and unpublish content.
11. Update website information.
12. Log out.
    C. Super Administrator Use Cases
    In addition to administrator capabilities:
13. Manage administrator accounts.
14. Assign user roles.
15. Manage system configurations.
16. Manage permissions.
17. View administrative activity logs.

================================================ 3. Use Case Diagram
==============================================

Main Flow:

1. Administrator opens login page.
2. System displays authentication form.
3. Administrator enters username and password.
4. System validates credentials.
5. System establishes an authenticated session.
6. Administrator is redirected to the dashboard.
   Alternative Flow:

- Invalid credentials: System displays an appropriate error.
- Inactive account: Access is denied.
- Missing credentials: Validation errors are displayed.
  Postcondition: Administrator is authenticated.
  UC-02: Manage Projects
  Attribute Description
  Use Case ID UC-02
  Primary Actor Administrator
  Precondition Administrator is authenticated.
  Trigger Administrator opens project management.

Main Flow:

1. Administrator opens the projects section.
2. System displays existing projects.
3. Administrator selects an action.
4. Administrator adds, edits or deletes a project.
5. System validates the submitted information.
6. System saves the changes.
7. System displays a success notification.
   Postcondition: Project information is updated.
   UC-03: Submit Contact Message
   Attribute Description
   Use Case ID UC-03
   Primary Actor Visitor
   Precondition Contact page is accessible.
   Trigger Visitor submits the contact form.

Main Flow:

1. Visitor opens contact page.
2. Visitor enters their information.
3. Visitor submits the form.
4. System validates the information.
5. System stores the message.
6. System confirms successful submission.
   Postcondition: Contact message is stored in PostgreSQL.
