@login @valid @smoke @regression @functional
Feature: Salesforce Login - Valid Credentials
  As a Salesforce user
  I want to log in with valid credentials
  So that I can access my Salesforce account

  Background:
    Given I navigate to the Salesforce login page

  @valid @smoke @critical
  Scenario: Successful login with valid credentials
    When I enter valid username and password
    And I click the login button
    Then I should be logged in successfully

  @valid @smoke @rememberme
  Scenario: Successful login with remember me functionality
    When I enter valid username and password
    And I check the remember me checkbox
    And I click the login button
    Then I should be logged in successfully
    And the remember me checkbox should be checked

  @valid @regression
  Scenario: Login with valid credentials and verify UI elements
    Then the username field should be visible
    And the password field should be visible
    And the login button should be visible
    And the remember me checkbox should be visible
    And the forgot password link should be visible

  @valid @regression
  Scenario: Login with valid credentials and verify page title
    Then the page title should contain "Salesforce"

  @valid @regression
  Scenario: Login with valid credentials and verify Salesforce logo
    Then the Salesforce logo should be visible

  @valid @regression
  Scenario: Successful login clears error messages
    When I enter valid username and password
    And I click the login button
    Then no error message should be displayed