# Test Plan

## Test Cases

| # | Test Case | Expected Result | Actual Result |
|---|---|---|---|
| 1 | View initial balance | Balance is 1000.00 | 1000.00 |
| 2 | Credit account with 100 | Balance becomes 1100.00 | 1100.00 |
| 3 | Credit account with 0 | Amount is rejected as invalid | Invalid amount |
| 4 | Credit account with a negative amount | Amount is rejected as invalid | Invalid amount |
| 5 | Debit account with 200 from 1000 | Balance becomes 800.00 | 800.00 |
| 6 | Debit account with 0 | Amount is rejected as invalid | Invalid amount |
| 7 | Debit account with a negative amount | Amount is rejected as invalid | Invalid amount |
| 8 | Debit more than the current balance | Debit is rejected for insufficient funds and balance is unchanged | Insufficient funds |
| 9 | Debit the entire balance | Balance becomes 0.00 | 0.00 |
| 10 | Credit then debit then view balance | Balance reflects both operations in sequence | Correct final balance |
| 11 | Enter an invalid menu option | Invalid option message is shown and menu repeats | Invalid option |
| 12 | Choose Exit from the menu | Program exits cleanly | Exited |
