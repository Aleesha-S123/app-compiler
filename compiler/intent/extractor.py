from compiler.intent.models import IntentIR

from compiler.llm.client import client

import json


SYSTEM_PROMPT = """

You are an app compiler intent extractor.

Extract user requirements into STRICT JSON.

Return ONLY valid JSON.

Required fields:

{
  "app_name": string,
  "app_type": string,
  "features": [],
  "entities": [],
  "roles": [],
  "monetization": []
}
If prompt mentions premium plan, subscriptions,
billing, payments, or upgrades,
include "premium" in monetization.

Do not include explanations.
Do not include markdown.
Do not omit fields.

"""


def extract_intent(prompt: str):

    try:

        response = client.chat.completions.create(

            model="llama-3.1-8b-instant",

            temperature=0,

            response_format={
                "type": "json_object"
            },

            messages=[

                {
                    "role": "system",
                    "content": SYSTEM_PROMPT
                },

                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        content = response.choices[0].message.content

        parsed = json.loads(content)

        validated = IntentIR(**parsed)

        return validated

    except Exception as e:

        print(
            "Intent extraction failed:",
            str(e)
        )

        return IntentIR(

            app_name="Fallback App",

            app_type="generic",

            features=["basic_crud"],

            entities=["users"],

            roles=["user"],

            monetization=[],

            assumptions=[
            "Defaulted to generic app"
            ]
        )