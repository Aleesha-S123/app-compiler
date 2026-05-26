def generate_db_schema(ir):

    return {

        "tables": [

            {
                "name": "users",

                "columns": [

                    {
                        "name": "id",
                        "type": "integer"
                    },

                    {
                        "name": "email",
                        "type": "string"
                    }
                ]
            },

            {
                "name": "contacts",

                "columns": [

                    {
                        "name": "id",
                        "type": "integer"
                    },

                    {
                        "name": "name",
                        "type": "string"
                    }
                ]
            }
        ]
    }