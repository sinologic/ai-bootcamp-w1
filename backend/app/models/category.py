from datetime import datetime, timezone

from ..extensions import db


class Category(db.Model):
    __tablename__ = "categories"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), unique=True, nullable=False)
    position = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    links = db.relationship(
        "Link", backref="category", cascade="all, delete-orphan", lazy=True
    )

    def to_dict(self, include_links=False):
        data = {
            "id": self.id,
            "name": self.name,
            "position": self.position,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
        if include_links:
            data["links"] = [link.to_dict() for link in self.links]
        return data
