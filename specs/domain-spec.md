# Domain Specification – Tour of Heroes

## Entity: Hero
- id: number
- name: string

## Use Cases

### List Heroes
Input: none  
Output: Hero[]

### Select Hero
Input: heroId (number)  
Output: selected Hero

### Update Hero Name
Input: heroId (number), name (string)  
Output: updated Hero

## Rules
- Selecting a hero replaces the previously selected hero
- Updating a hero name affects only the selected hero
