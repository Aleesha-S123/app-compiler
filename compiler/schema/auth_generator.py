def generate_auth_schema(ir):

    roles = {}

    for role in ir.roles:

        if role == "admin":

            roles["admin"] = [
                "manage_users",
                "manage_contacts",
                "view_analytics"
            ]

        elif role == "premium":

            roles["premium"] = [
                "access_premium_features"
            ]

        elif role == "basic":

            roles["basic"] = [
                "basic_access"
            ]

        else:

            roles[role] = [
                "default_access"
            ]

    return {
        "roles": roles
    }