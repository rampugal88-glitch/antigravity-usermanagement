# As a API developer, I want to build a user microservice so that I can use the end point to add user, manage user and delete user

**ID**: `1`
**Notion Page ID**: `2b5092d6-d95b-80ab-b467-c7c816b7afc8`

## Description

User microservice is like /user. this will have /user/add and /user/[id] for details and /user/update/[1]

## Gherkin Stories

Feature: User Microservice API

Scenario: Successfully add a new user
  Given the user microservice is running
  And I have valid user data (name, email, password)
  When I send a POST request to /user/add with the user data
  Then the API should return a 201 Created status
  And the response should contain the new user ID
  And the user should be persisted in the database

Scenario: Retrieve user details by ID
  Given a user with ID 123 exists in the system
  When I send a GET request to /user/123
  Then the API should return a 200 OK status
  And the response should contain the user's details (name, email, created date)

Scenario: Retrieve non-existent user by ID
  Given no user exists with ID 999
  When I send a GET request to /user/999
  Then the API should return a 404 Not Found status
  And the response should contain an appropriate error message

Scenario: Successfully update an existing user
  Given a user with ID 1 exists in the system
  And I have updated user data (new name, new email)
  When I send a PUT request to /user/update/1 with the updated data
  Then the API should return a 200 OK status
  And the response should contain the updated user details
  And the changes should be persisted in the database

Scenario: Update non-existent user
  Given no user exists with ID 999
  When I send a PUT request to /user/update/999
  Then the API should return a 404 Not Found status
  And the response should contain an appropriate error message

Scenario: Add user with missing required fields
  Given I have incomplete user data (missing email)
  When I send a POST request to /user/add
  Then the API should return a 400 Bad Request status
  And the response should indicate which required fields are missing

Scenario: Add user with duplicate email
  Given a user with email '[test@example.com](mailto:test@example.com)' already exists
  When I send a POST request to /user/add with the same email
  Then the API should return a 409 Conflict status
  And the response should indicate the email is already in use

Scenario: Update user with invalid data format
  Given a user with ID 1 exists in the system
  When I send a PUT request to /user/update/1 with invalid email format
  Then the API should return a 400 Bad Request status
  And the response should indicate the validation error

## Page Content

