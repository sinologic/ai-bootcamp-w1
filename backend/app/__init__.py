from flask import Flask
from flask_cors import CORS
from flasgger import Swagger

from .config import config
from .extensions import db, migrate


def create_app(config_name="default"):
    app = Flask(__name__)
    app.config.from_object(config[config_name])

    db.init_app(app)
    migrate.init_app(app, db)
    CORS(app, origins=["http://localhost:3000"])
    Swagger(app)

    from .routes import register_routes
    register_routes(app)

    return app
