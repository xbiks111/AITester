@login @invalid @regression @functional
Feature: Salesforce Login - Invalid Credentials
  As a Salesforce user
  I want to see appropriate error messages when entering invalid credentials
  So that I can correct my login information

  Background:
    Given I navigate to the Salesforce login page

  @invalid @smoke @critical
  Scenario: Login with wrong password
    When I enter valid username and wrong password
    And I click the login button
    Then I should see an error message indicating invalid credentials

  @invalid @smoke @critical
  Scenario: Login with non-existent email
    When I enter non-existent email and valid password
    And I click the login button
    Then I should see an error message indicating invalid credentials

  @invalid @regression
  Scenario: Login with empty username
    When I enter empty username and valid password
    And I click the login button
    Then I should see an error message indicating username is required

  @invalid @regression
  Scenario: Login with empty password
    When I enter valid username and empty password
    And I click the login button
    Then I should see an error message indicating password is required

  @invalid @regression
  Scenario: Login with invalid email format
    When I enter invalid email format and valid password
    And I click the login button
    Then I should see an error message indicating invalid credentials

  @invalid @regression
  Scenario: Login with both fields empty
    When I leave both username and password empty
    And I click the login button
    Then I should see an error message indicating credentials are required

  @invalid @regression
  Scenario: Login with special characters in password
    When I enter valid username and password with special characters
    And I click the login button
    Then I should see an error message indicating invalid credentials

  @invalid @regression
  Scenario: Verify error message disappears after entering valid credentials
    When I enter valid username and wrong password
    And I click the login button
    Then I should see an error message indicating invalid credentials
    When I enter valid username and valid password
    And I click the login button
    Then I should be logged in successfully

  @invalid @regression
  Scenario: Login with SQL injection attempt
    When I enter SQL injection in username field
    And I enter valid password
    And I click the login button
    Then I should see an error message indicating invalid credentials

  @invalid @regression
  Scenario: Login with XSS attempt in username
    When I enter XSS payload in username field
    And I enter valid password
    And I click the login button
    Then I should see an error message indicating invalid credentials