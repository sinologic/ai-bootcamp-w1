from flask import Blueprint, jsonify, request

from ..extensions import db
from ..models import Category

categories_bp = Blueprint("categories", __name__)


@categories_bp.route("/api/categories", methods=["GET"])
def list_categories():
    """List all categories with their links
    ---
    tags:
      - Categories
    responses:
      200:
        description: List of categories with nested links
        schema:
          type: array
          items:
            type: object
            properties:
              id:
                type: integer
              name:
                type: string
              position:
                type: integer
              created_at:
                type: string
              links:
                type: array
                items:
                  type: object
    """
    categories = Category.query.order_by(Category.position).all()
    return jsonify([c.to_dict(include_links=True) for c in categories])


@categories_bp.route("/api/categories", methods=["POST"])
def create_category():
    """Create a new category
    ---
    tags:
      - Categories
    parameters:
      - in: body
        name: body
        required: true
        schema:
          type: object
          required:
            - name
          properties:
            name:
              type: string
              example: Dev Tools
            position:
              type: integer
              example: 0
    responses:
      201:
        description: Category created
      400:
        description: Missing name
      409:
        description: Category already exists
    """
    data = request.get_json(silent=True) or {}
    name = data.get("name")
    if not name:
        return jsonify({"error": "name is required"}), 400

    if Category.query.filter_by(name=name).first():
        return jsonify({"error": "category already exists"}), 409

    category = Category(name=name, position=data.get("position", 0))
    db.session.add(category)
    db.session.commit()
    return jsonify(category.to_dict()), 201


@categories_bp.route("/api/categories/<int:category_id>", methods=["DELETE"])
def delete_category(category_id):
    """Delete a category and its links
    ---
    tags:
      - Categories
    parameters:
      - in: path
        name: category_id
        type: integer
        required: true
    responses:
      200:
        description: Category deleted
      404:
        description: Category not found
    """
    category = db.session.get(Category, category_id)
    if not category:
        return jsonify({"error": "category not found"}), 404

    db.session.delete(category)
    db.session.commit()
    return jsonify({"message": "deleted"}), 200
