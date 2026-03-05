from .categories import categories_bp
from .links import links_bp


def register_routes(app):
    app.register_blueprint(categories_bp)
    app.register_blueprint(links_bp)
