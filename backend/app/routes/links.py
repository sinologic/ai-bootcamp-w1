from flask import Blueprint, jsonify, request

from ..extensions import db
from ..models import Category, Link

links_bp = Blueprint("links", __name__)


@links_bp.route("/api/links", methods=["GET"])
def list_links():
    """List links, optionally filtered by category
    ---
    tags:
      - Links
    parameters:
      - in: query
        name: category_id
        type: integer
        required: false
        description: Filter by category ID
    responses:
      200:
        description: List of links
        schema:
          type: array
          items:
            type: object
            properties:
              id:
                type: integer
              name:
                type: string
              url:
                type: string
              category_id:
                type: integer
              position:
                type: integer
              created_at:
                type: string
    """
    query = Link.query.order_by(Link.position)
    category_id = request.args.get("category_id", type=int)
    if category_id is not None:
        query = query.filter_by(category_id=category_id)
    return jsonify([link.to_dict() for link in query.all()])


@links_bp.route("/api/links", methods=["POST"])
def create_link():
    """Create a new link
    ---
    tags:
      - Links
    parameters:
      - in: body
        name: body
        required: true
        schema:
          type: object
          required:
            - name
            - url
            - category_id
          properties:
            name:
              type: string
              example: Google
            url:
              type: string
              example: https://google.com
            category_id:
              type: integer
              example: 1
            position:
              type: integer
              example: 0
    responses:
      201:
        description: Link created
      400:
        description: Missing required fields
      404:
        description: Category not found
    """
    data = request.get_json(silent=True) or {}
    name = data.get("name")
    url = data.get("url")
    category_id = data.get("category_id")

    if not name or not url or category_id is None:
        return jsonify({"error": "name, url, and category_id are required"}), 400

    if not db.session.get(Category, category_id):
        return jsonify({"error": "category not found"}), 404

    link = Link(
        name=name, url=url, category_id=category_id,
        position=data.get("position", 0),
    )
    db.session.add(link)
    db.session.commit()
    return jsonify(link.to_dict()), 201


@links_bp.route("/api/links/<int:link_id>", methods=["PUT"])
def update_link(link_id):
    """Update an existing link
    ---
    tags:
      - Links
    parameters:
      - in: path
        name: link_id
        type: integer
        required: true
      - in: body
        name: body
        schema:
          type: object
          properties:
            name:
              type: string
            url:
              type: string
            position:
              type: integer
    responses:
      200:
        description: Link updated
      404:
        description: Link not found
    """
    link = db.session.get(Link, link_id)
    if not link:
        return jsonify({"error": "link not found"}), 404

    data = request.get_json(silent=True) or {}
    for field in ("name", "url", "position"):
        if field in data:
            setattr(link, field, data[field])

    db.session.commit()
    return jsonify(link.to_dict())


@links_bp.route("/api/links/<int:link_id>", methods=["DELETE"])
def delete_link(link_id):
    """Delete a link
    ---
    tags:
      - Links
    parameters:
      - in: path
        name: link_id
        type: integer
        required: true
    responses:
      200:
        description: Link deleted
      404:
        description: Link not found
    """
    link = db.session.get(Link, link_id)
    if not link:
        return jsonify({"error": "link not found"}), 404

    db.session.delete(link)
    db.session.commit()
    return jsonify({"message": "deleted"}), 200
