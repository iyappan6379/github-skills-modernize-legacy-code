# Accounting System Documentation

## Overview

The legacy COBOL accounting system manages one in-memory account balance for Mergington High School. It supports crediting an account, debiting an account, and viewing the current balance through an interactive text menu.

## Architecture

- `src/cobol/main.cob` (main program): Displays the menu, reads the user's choice, prompts for amounts, calls the operations program, and repeats until the user exits.
- `src/cobol/operations.cob` (operations program): Receives an operation type (`TOTAL`, `CREDIT`, or `DEBIT`) and an amount. It validates amounts, applies credits and debits, checks for sufficient funds before debiting, and displays the resulting balance.
- `src/cobol/data.cob` (data program): Holds the shared account balance, initialized to 1000.00. It returns the current balance or updates it when called with `READ` or `WRITE`.

## Data Flow

1. The user chooses Credit, Debit, View Balance, or Exit in main.
2. For credit or debit, main prompts for an amount and calls operations with the operation type and amount.
3. Operations calls data to read the current balance.
4. Operations calculates the new balance, then calls data to write it.
5. Operations displays the final balance and returns control to main.

## Key Business Logic

- Amounts must be positive; zero or negative amounts are rejected.
- A debit is rejected when it exceeds the current balance (insufficient funds).
- Crediting adds the amount to the balance.
- Debiting subtracts the amount from the balance.
- Viewing the balance does not change it.

## Diagram

```mermaid
graph TD
  User --> Main[main.cob menu]
  Main --> Operations[operations.cob credit debit total]
  Operations --> Data[data.cob balance storage]
  Data --> Operations
  Operations --> Main
```
