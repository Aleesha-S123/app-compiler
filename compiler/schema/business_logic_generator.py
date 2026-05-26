def generate_business_logic(ir):

    rules = []

    if "premium" in ir.monetization:

        rules.append(
            {
                "name": "premium_gating",
                "condition": "user.plan == 'premium'",
                "applies_to": [
                    "analytics",
                    "advanced_dashboard"
                ],
                "fallback": "show_upgrade_prompt"
            }
        )

    if "admin" in ir.roles:

        rules.append(
            {
                "name": "admin_analytics_access",
                "condition": "user.role == 'admin'",
                "applies_to": [
                    "analytics"
                ],
                "fallback": "hide_component"
            }
        )

    return {
        "rules": rules
    }