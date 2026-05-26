def generate_ui_schema(ir):

    pages = []

    features = [feature.lower() for feature in ir.features]
    entities = [entity.lower() for entity in ir.entities]

    if "authentication" in features or "login" in features:
        pages.append(
            {
                "route": "/login",
                "title": "Login",
                "layout": "centered",
                "components": [
                    {
                        "type": "form",
                        "title": "Sign in",
                        "fields": ["email", "password"],
                        "api": "/login"
                    }
                ]
            }
        )

    dashboard_components = []

    if "contacts" in features or "contacts" in entities:
        dashboard_components.append(
            {
                "type": "stat",
                "title": "Total Contacts",
                "value": "128"
            }
        )

        dashboard_components.append(
            {
                "type": "table",
                "title": "Contacts",
                "api": "/contacts",
                "columns": ["id", "name", "email", "status"]
            }
        )

    if "products" in entities or "inventory" in features:
        dashboard_components.append(
            {
                "type": "table",
                "title": "Products",
                "api": "/products",
                "columns": ["id", "name", "stock", "price"]
            }
        )

    if "tasks" in entities or "project" in ir.app_type.lower():
        dashboard_components.append(
            {
                "type": "kanban",
                "title": "Tasks",
                "columns": ["Todo", "In Progress", "Done"]
            }
        )

    if "analytics" in features:
        dashboard_components.append(
            {
                "type": "chart",
                "title": "Analytics"
            }
        )

    if "premium" in ir.monetization:
        dashboard_components.append(
            {
                "type": "billing",
                "title": "Premium Plan",
                "plan": "premium"
            }
        )

    if not dashboard_components:
        dashboard_components.append(
            {
                "type": "text",
                "title": "Generated App",
                "content": "Your app structure was generated from the prompt."
            }
        )

    pages.append(
        {
            "route": "/dashboard",
            "title": "Dashboard",
            "layout": "sidebar",
            "components": dashboard_components
        }
    )

    return {
        "pages": pages
    }