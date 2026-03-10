Feature: EMI loan Validations
  Validate that EMI calculations and pie chart values are correct
  for different home loan inputs.

  Scenario Outline: Verify EMI calculation for different loan scenarios

    Given I launch the EMI calculator application
    When I navigate to the Home Loan tab
    And I enter loan amount "<amount>" interest rate "<rate>" and tenure "<tenure>" years
    Then the EMI value should match the calculated value for <amount>, <rate>, <tenure>
    And I should see the EMI pie chart
    And the pie chart values should be greater than zero


  Scenario Outline: User verifies the bar chart
    Given I launch the EMI calculator application
    When I navigate to the Personal loan tab
    And I set Personal Loan amount "1000000" Interest Rate "12" and tenure "5" years
    Then I see the bar chart
    And I count total number of bar in the chart
    And I validate the values displayed in a bar tooltip


