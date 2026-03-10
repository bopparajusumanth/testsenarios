Feature: Validate EMI Pie Chart

  Scenario Outline: Validate EMI Pie Chart for Home Loan
    Given I launch the EMI calculator application
    When I navigate to the Home Loan tab
    And I enter <amount> as the loan amount
    And I enter <rate> as the interest rate
    And I enter <tenure> as the tenure in years
    Then I should see the EMI pie chart
    And the pie chart values should be greater than zero
    And the EMI value should match the calculated value for <amount>, <rate>, <tenure>

    Examples:
      | amount | rate  | tenure |
      | 2500000 | 10   | 10     |
      | 5000000 | 7.5  | 15     |
