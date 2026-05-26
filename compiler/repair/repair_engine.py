def repair_missing_routes(ui_schema, api_schema):

    repairs = []

    routes = [
        endpoint["path"]
        for endpoint in api_schema["endpoints"]
    ]

    for page in ui_schema["pages"]:

        for component in page["components"]:

            if "api" in component:

                api = component["api"]

                if api not in routes:

                    api_schema["endpoints"].append(
                        {
                            "path": api,
                            "method": "GET",
                            "response_table": "contacts"
                        }
                    )

                    repairs.append(
                        f"Created missing route {api}"
                    )

    return api_schema, repairs