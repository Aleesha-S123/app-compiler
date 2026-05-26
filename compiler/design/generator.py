from .models import AppDesign

def generate_design(ir):

    return AppDesign(

        modules=[
            "auth",
            "contacts",
            "analytics"
        ],

        pages=[
            "/login",
            "/dashboard",
            "/contacts"
        ],

        services=[
            "auth_service",
            "contact_service"
        ],

        flows=[
            "login_flow",
            "contact_management_flow"
        ]
    )