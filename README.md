# AI App Compiler

A Base44-style AI app builder prototype that converts natural language into validated app configuration and renders a working app preview.

## Features

- Multi-stage generation pipeline
- Intent extraction
- System design layer
- UI/API/DB/Auth schema generation
- Business logic generation
- Validation and repair engine
- Runtime preview
- Evaluation metrics
- Export JSON

## Architecture

Natural Language  
→ Intent Extraction  
→ System Design  
→ Schema Generation  
→ Validation  
→ Repair  
→ Runtime Preview  

## Reliability

The LLM is treated as an untrusted parser. The system validates and repairs output before execution.

## Run Backend

```bash
uvicorn backend.main:app --reload