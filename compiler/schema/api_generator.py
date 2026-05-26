def generate_api_schema(ir):

    return {

        "endpoints": [

            {
                "path": "/contacts",

                "method": "GET",

                "response_table": "contacts"
            }
        ]
    }