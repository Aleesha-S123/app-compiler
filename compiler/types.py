from typing import List, Dict
from pydantic import BaseModel


class TableColumn(BaseModel):

    name: str
    type: str


class Table(BaseModel):

    name: str
    columns: List[TableColumn]


class DatabaseSchema(BaseModel):

    tables: List[Table]


class Endpoint(BaseModel):

    path: str
    method: str
    response_table: str


class ApiSchema(BaseModel):

    endpoints: List[Endpoint]


class UIComponent(BaseModel):

    type: str
    api: str


class UIPage(BaseModel):

    route: str
    components: List[UIComponent]


class UISchema(BaseModel):

    pages: List[UIPage]
