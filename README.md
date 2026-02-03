# Tour of Heroes – Spec Driven Development (Angular)

This project demonstrates **Spec-Driven Development (SDD)** applied to Angular using the `ai-specs` methodology.

## 📌 What is SDD here?
- Specifications are the source of truth
- Code is generated to satisfy specs
- Angular is a delivery detail
- AI is used to implement, not to decide behavior

## 📁 Folder Structure

tour-of-heroes-sdd/
  ├── specs/ # System, domain and UI  specifications  
  ├── ai-specs/  
  │ ├── specs/ # Development standards and rules  
  │ └── changes/ # AI-generated implementation plans  
  └── angular/ # Generated Angular application  


## 🧭 Workflow

1. Write specifications in `/specs`
2. Define Angular standards in `/ai-specs/specs`
3. Generate an implementation plan in `/ai-specs/changes`
4. Ask an AI to implement Angular following the plan
5. Validate implementation against specs

## 🎯 Outcome

- Full Angular Tour of Heroes application
- Code strictly aligned with specifications
- Clear separation between behavior and implementation
- Portfolio-ready SDD example
