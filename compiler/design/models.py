from pydantic import BaseModel
from typing import List

class AppDesign(BaseModel):

    modules: List[str]

    pages: List[str]

    services: List[str]

    flows: List[str]