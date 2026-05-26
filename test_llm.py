from compiler.llm.client import client

response = client.chat.completions.create(

    model="llama-3.1-8b-instant",

    messages=[
        {
            "role": "user",
            "content": "Say hello"
        }
    ]
)

print(
    response.choices[0].message.content
)