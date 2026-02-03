# Tour of Heroes – System Specification

## Overview
The system allows users to browse a list of heroes, select one hero, and update the selected hero’s name.

## Scenario: Application startup
Given the application starts  
When the system initializes  
Then a list of heroes is available to the user

## Scenario: Hero selection
Given a list of heroes  
When the user selects a hero by its identifier  
Then that hero becomes the selected hero

## Scenario: Hero update
Given a hero is selected  
When the user updates the hero name  
Then the selected hero reflects the updated name

## Constraints
- The system must keep a single selected hero at a time
- Hero identifiers are unique
