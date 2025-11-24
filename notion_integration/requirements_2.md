# As a admin user, I should be able to view user management system so that I can add user, edit user information and update the details to the system and the list should have updated user information as well 

**ID**: `2`
**Notion Page ID**: `2b5092d6-d95b-80dc-941b-cf1d2bcf9ec1`

## Gherkin Stories

Feature: User Management System UI

Scenario: Admin views the user management list
  Given I am logged in as an admin user
  When I navigate to the user management system
  Then I should see a list of all users
  And the list should display user information (name, email, role, status)

Scenario: Admin adds a new user through the UI
  Given I am on the user management system page
  When I click the "Add User" button
  And I fill in the user form with valid information (name, email, role)
  And I submit the form
  Then the new user should appear in the user list
  And I should see a success confirmation message
  And the user list should be updated automatically

Scenario: Admin edits existing user information
  Given I am viewing the user management list
  And a user with ID 5 exists in the system
  When I click the "Edit" button for user ID 5
  And I modify the user's name and email
  And I save the changes
  Then the updated information should appear in the user list
  And I should see a success confirmation message
  And the changes should persist after page refresh

Scenario: Admin updates user with invalid email format
  Given I am editing an existing user
  When I enter an invalid email format (e.g., "notanemail")
  And I attempt to save the changes
  Then I should see a validation error message
  And the form should not be submitted
  And the user list should remain unchanged

Scenario: Admin cancels user edit operation
  Given I am editing a user's information
  And I have made changes to the form
  When I click the "Cancel" button
  Then the changes should be discarded
  And I should return to the user list view
  And the user information should remain unchanged

Scenario: Admin views empty user list
  Given no users exist in the system
  When I navigate to the user management system
  Then I should see an empty state message
  And I should see an option to add the first user

Scenario: User list updates automatically after changes
  Given I am viewing the user management list
  When another admin adds or updates a user
  Then the user list should refresh automatically
  And I should see the most recent user data without manual refresh

Scenario: Admin attempts to add user with duplicate email
  Given a user with email '[admin@example.com](mailto:admin@example.com)' already exists
  When I try to add a new user with the same email
  And I submit the form
  Then I should see an error message indicating the email is already in use
  And the form should not be submitted
  And the user should not be added to the list

