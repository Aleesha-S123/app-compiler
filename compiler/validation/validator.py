from compiler.types import (
    DatabaseSchema,
    ApiSchema,
    UISchema
)


class ValidationResult:

    def __init__(self):

        self.errors = []

        self.valid = True

    def add_error(self, error):

        self.errors.append(error)

        self.valid = False


def validate_api_db(
    api_schema,
    db_schema
):

    result = ValidationResult()

    tables = []

    for table in db_schema["tables"]:

        tables.append(
            table["name"]
        )

    for endpoint in api_schema["endpoints"]:

        if endpoint["response_table"] not in tables:

            result.add_error(
                f"Missing DB table: "
                f"{endpoint['response_table']}"
            )

    return result


def validate_ui_api(
    ui_schema,
    api_schema
):

    result = ValidationResult()

    routes = []

    for endpoint in api_schema["endpoints"]:

        routes.append(
            endpoint["path"]
        )

    for page in ui_schema["pages"]:

        for component in page["components"]:

            if "api" in component:

                if component["api"] not in routes:

                    result.add_error(
                        f"Missing API route: "
                        f"{component['api']}"
                    )

    return result

def validate_auth_roles(auth_schema, ir):

    result = ValidationResult()

    roles = auth_schema["roles"]

    for role in ir.roles:

        if role not in roles:

            result.add_error(
                f"Missing role definition: {role}"
            )

    return result