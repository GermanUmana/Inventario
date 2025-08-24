from fastapi import FastAPI, HTTPException, Request, Depends
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from typing import List
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models

from fastapi import FastAPI, Request, templating
from starlette.responses import FileResponse

from fastapi import FastAPI, Request


app = FastAPI()

# Configurar archivos estáticos
app.mount("/static", StaticFiles(directory="static"), name="static")

# Configurar plantillas
templates = Jinja2Templates(directory="templates")


@app.get("/", response_class=HTMLResponse)
async def read_item(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})


# Crea las tablas en la base de datos si no existen
models.Base.metadata.create_all(bind=engine)
# Dependencia para obtener sesión de base de datos en rutas
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
# Modelo de datos de los carros utilizando Pydantic
class Repuesto(BaseModel):
    id: str
    marca: str
    modelo: int
    nombre: str
    cantidad: int
    
    class Config:
        orm_mode = True

# Datos simulados
#inventarios = [
#    Repuesto(id="5", nombre="Piston", cantidad=10),
#    Repuesto(id="6", nombre="Culata", cantidad=15),
#]
# Crear la aplicación FastAPI
app = FastAPI()
templates = Jinja2Templates(directory="templates")

# Servir archivos estáticos
app.mount("/static", StaticFiles(directory="static"), name="static")
@app.get("/", response_class=HTMLResponse) 
async def home(request: Request): 
    return templates.TemplateResponse("index.html", {"request": request})

# Obtener lista de repuestos
@app.get("/inventarios", response_model=List[Repuesto]) 
def get_inventarios(db: Session = Depends(get_db)): 
    return db.query(models.RepuestoDB).all()

## Crear un repuesto
@app.post("/inventarios", status_code=201) 
def create_repuesto(repuesto: Repuesto, db: Session = Depends(get_db)):
    db_repuesto = models.RepuestoDB(**repuesto.dict()) 
    db.add(db_repuesto)                          
    db.commit()                               
    db.refresh(db_repuesto)                      
    return {"message": "Repuesto creado"}     
       
# Eliminar un repuesto
@app.delete("/inventarios/{id}") 
def delete_repuesto(id: str, db: Session = Depends(get_db)):
    repuesto = db.query(models.RepuestoDB).filter(models.RepuestoDB.id == id).first() 
    if not repuesto: 
        raise HTTPException(status_code=404, detail="Repuesto no encontrado") 
    db.delete(repuesto) 
    db.commit()         
    return {"message": "Repuesto eliminado"}

# Actualizar un repuesto
@app.put("/inventarios/{id}") 
def update_repuesto(id: str, repuesto: Repuesto, db: Session = Depends(get_db)):
    repuesto_db = db.query(models.RepuestoDB).filter(models.RepuestoDB.id == id).first()
    if not repuesto_db: 
        raise HTTPException(status_code=404, detail="Repuesto no encontrado")
    repuesto_db.marca = repuesto.marca 
    repuesto_db.modelo = repuesto.modelo 
    repuesto_db.nombre = repuesto.nombre 
    repuesto_db.cantidad = repuesto.cantidad 
    db.commit()
    return {"message": "Repuesto actualizado"}

