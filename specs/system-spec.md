# SDD Tour of Heroes - System Specification

## Feature: Heroes Management

### Scenario: List heroes
Given the application starts
When the system initializes
Then a list of heroes is available

### Scenario: Select a hero
Given a list of heroes
When the user selects a hero by id
Then the hero with that id becomes selected

### Scenario: Update hero name
Given a selected hero
When the user updates the name
Then the hero name is updated in the system
