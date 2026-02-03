# Domain Specification - Tour of Heroes

## Entities

Hero:
- id: number
- name: string

## Contracts

GET /heroes
- Returns a list of Hero

GET /heroes/{id}
- Returns a Hero by id

PATCH /heroes/{id}
- Updates name of a hero
