from pydantic import BaseModel
from typing import List
from typing import Optional

class IntentIR(BaseModel):

    app_name: str

    app_type: str

    features: List[str]

    entities: List[str]

    roles: List[str]

    monetization: List[str]

    assumptions: Optional[list[str]] = []