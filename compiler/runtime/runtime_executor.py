def simulate_execution(ui_schema, api_schema):

    execution_log = []

    routes = [
        endpoint["path"]
        for endpoint in api_schema["endpoints"]
    ]

    for page in ui_schema["pages"]:

        execution_log.append(
            f"Rendering page: {page['route']}"
        )

        for component in page["components"]:

            component_type = component.get("type", "unknown")

            if "api" in component:

                api = component["api"]

                if api in routes:

                    execution_log.append(
                        f"{component_type} component connected successfully to API: {api}"
                    )

                else:

                    execution_log.append(
                        f"Execution failed. Missing API: {api}"
                    )

            else:

                execution_log.append(
                    f"{component_type} component rendered without API dependency"
                )

    return execution_log