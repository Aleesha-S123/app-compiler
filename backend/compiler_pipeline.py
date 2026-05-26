import time

from compiler.intent.extractor import extract_intent
from compiler.design.generator import generate_design

from compiler.schema.db_generator import generate_db_schema
from compiler.schema.api_generator import generate_api_schema
from compiler.schema.ui_generator import generate_ui_schema
from compiler.schema.auth_generator import generate_auth_schema

from compiler.validation.validator import (
    validate_api_db,
    validate_ui_api,
    validate_auth_roles,
)

from compiler.repair.repair_engine import repair_missing_routes
from compiler.runtime.runtime_executor import simulate_execution
from compiler.schema.business_logic_generator import generate_business_logic

def run_pipeline(prompt: str):

    start_time = time.time()

    logs = []
    repair_count = 0
    validation_errors = []

    logs.append("Stage 1: Intent Extraction")
    ir = extract_intent(prompt)

    logs.append("Stage 2: System Design Layer")
    design = generate_design(ir)

    logs.append("Stage 3: Schema Generation")
    db_schema = generate_db_schema(ir)
    api_schema = generate_api_schema(ir)
    ui_schema = generate_ui_schema(ir)
    auth_schema = generate_auth_schema(ir)
    business_logic = generate_business_logic(ir)
    logs.append("Stage 4: Validation Layer")

    api_db_result = validate_api_db(api_schema, db_schema)

    if not api_db_result.valid:
        validation_errors.extend(api_db_result.errors)

    ui_api_result = validate_ui_api(ui_schema, api_schema)

    if not ui_api_result.valid:
        validation_errors.extend(ui_api_result.errors)

    auth_result = validate_auth_roles(auth_schema, ir)

    if not auth_result.valid:
        validation_errors.extend(auth_result.errors)

    if validation_errors:

        logs.append(f"Validation errors found: {validation_errors}")

        logs.append("Stage 5: Repair Layer")

        api_schema, repairs = repair_missing_routes(
            ui_schema,
            api_schema
        )

        repair_count += len(repairs)
        logs.extend(repairs)

        logs.append("Re-running validation after repair")

        validation_errors = []

        api_db_result = validate_api_db(api_schema, db_schema)

        if not api_db_result.valid:
            validation_errors.extend(api_db_result.errors)

        ui_api_result = validate_ui_api(ui_schema, api_schema)

        if not ui_api_result.valid:
            validation_errors.extend(ui_api_result.errors)

        auth_result = validate_auth_roles(auth_schema, ir)

        if not auth_result.valid:
            validation_errors.extend(auth_result.errors)

    else:

        logs.append("Validation passed without repair")

    logs.append("Stage 6: Execution Simulation")

    execution_result = simulate_execution(
        ui_schema,
        api_schema
    )

    latency = round(time.time() - start_time, 3)

    return {
        "status": "success" if len(validation_errors) == 0 else "failed",

        "logs": logs,

        "metrics": {
            "latency_seconds": latency,
            "repair_count": repair_count,
            "validation_error_count": len(validation_errors),
        },

        "validation_errors": validation_errors,

        "intent": ir.dict(),

        "design": design.dict(),

        "db_schema": db_schema,

        "api_schema": api_schema,

        "ui_schema": ui_schema,

        "auth_schema": auth_schema,

        "execution": execution_result,

        "business_logic": business_logic
    }