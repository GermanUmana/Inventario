from sqlalchemy import Column, Integer, String
from database import Base

class RepuestoDB(Base):
    __tablename__="inventarios"

    id = Column(String, primary_key=True, index=True)
    marca = Column(String, index=True)
    modelo = Column(Integer)
    nombre = Column(String, index=True)
    cantidad = Column(Integer)