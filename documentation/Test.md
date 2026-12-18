# SOFTWARE TESTING DOCUMENTATION

**Project:** Personal Portfolio Website  
**Version:** 1.0  
**Status:** Test Plan

## 1. Introduction

This document defines the testing strategy and test cases for verifying the functionality, security, reliability and usability of the Portfolio Website.

## 2. Testing Objectives

- Verify that all functional requirements are implemented.
- Identify application defects.
- Verify database operations.
- Test administrator authentication.
- Verify access permissions.
- Test security controls.
- Verify responsive layouts.

## 3. Testing Types

### 3.1 Unit Testing

Testing individual components, including:

- Django models.
- Forms.
- Validators.
- Utility functions.

### 3.2 Integration Testing

Testing interactions between:

- Django applications.
- PostgreSQL.
- Image storage.
- Authentication.
- Contact forms.

### 3.3 Functional Testing

Testing complete application workflows.

### 3.4 Security Testing

Checking:

- SQL injection prevention.
- XSS prevention.
- CSRF protection.
- Authentication.
- Authorization.
- File upload validation.

### 3.5 UI Testing

Checking:

- Navigation.
- Forms.
- Buttons.
- Responsive layouts.
- Browser compatibility.

## 4. Test Environment

| Component         | Technology            |
| ----------------- | --------------------- |
| Operating System  | Windows               |
| Backend           | Django                |
| Database          | PostgreSQL            |
| Language          | Python                |
| Browser           | Chrome, Firefox, Edge |
| Testing Framework | Django Test Framework |

Exact software versions will be recorded during implementation.

## 5. Functional Test Cases

| ID    | Test Case                                    | Expected Result             |
| ----- | -------------------------------------------- | --------------------------- |
| TC001 | Administrator login with valid credentials   | Login successful            |
| TC002 | Administrator login with invalid credentials | Login rejected              |
| TC003 | Visitor accesses dashboard                   | Access denied or redirected |
| TC004 | Administrator creates product                | Product saved               |
| TC005 | Administrator edits product                  | Product updated             |
| TC006 | Administrator deletes product                | Product deleted             |
| TC007 | Administrator creates category               | Category saved              |
| TC008 | Administrator uploads valid image            | Image uploaded              |
| TC009 | Administrator uploads invalid file           | Upload rejected             |
| TC010 | Visitor views published project              | Project displayed           |
| TC011 | Visitor accesses draft project               | Project unavailable         |
| TC012 | Visitor searches projects                    | Matching results displayed  |
| TC013 | Visitor filters by category                  | Matching projects displayed |
| TC014 | Visitor submits valid contact form           | Message saved               |
| TC015 | Visitor submits invalid email                | Validation error displayed  |
| TC016 | Administrator views messages                 | Messages displayed          |
| TC017 | Administrator marks message as read          | Read status updated         |
| TC018 | Administrator logs out                       | Session terminated          |

## 6. Security Test Cases

| ID    | Test                                         | Expected Result             |
| ----- | -------------------------------------------- | --------------------------- |
| ST001 | Submit SQL injection-like input              | Input handled safely        |
| ST002 | Submit script-like input                     | Content safely escaped      |
| ST003 | Submit POST without CSRF token               | Request rejected            |
| ST004 | Access protected page without authentication | Access denied or redirected |
| ST005 | Upload unsupported file                      | Upload rejected             |
| ST006 | Check production DEBUG setting               | DEBUG disabled              |
| ST007 | Inspect repository for secrets               | No real credentials exposed |

## 7. Performance Testing

We will examine:

- Homepage loading performance.
- Project listing performance.
- Database query efficiency.
- Image loading performance.
- Dashboard responsiveness.

## 8. Test Execution Results

Each test will be recorded using the following format:

| Test ID | Actual Result | Status  | Remarks                 |
| ------- | ------------- | ------- | ----------------------- |
| TC001   | Pending       | Not Run | Awaiting implementation |
| TC002   | Pending       | Not Run | Awaiting implementation |
| TC003   | Pending       | Not Run | Awaiting implementation |

Allowed statuses:

- Pass
- Fail
- Blocked
- Not Run

## 9. Defect Management

Every discovered defect should include:

- Defect ID.
- Description.
- Steps to reproduce.
- Expected result.
- Actual result.
- Severity.
- Resolution status.

## 10. Testing Completion Criteria

Testing is complete when:

1. All critical application workflows pass.
2. Critical and high-severity defects are resolved.
3. Security checks are completed.
4. Responsive layouts are verified.
5. Database operations are verified.
6. Final test results are documented.

**Current status:** Testing plan prepared. Actual execution will begin after implementation.
