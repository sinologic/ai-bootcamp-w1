import pytest
from sqlalchemy.exc import IntegrityError

from app.extensions import db
from app.models import Category, Link


class TestCategoryModel:
    def test_create_category(self, db_session):
        cat = Category(name="Dev Tools", position=1)
        db_session.add(cat)
        db_session.commit()
        assert cat.id is not None
        assert cat.name == "Dev Tools"
        assert cat.position == 1
        assert cat.created_at is not None

    def test_category_unique_name(self, db_session):
        db_session.add(Category(name="Unique"))
        db_session.commit()
        db_session.add(Category(name="Unique"))
        with pytest.raises(IntegrityError):
            db_session.commit()

    def test_category_to_dict(self, db_session):
        cat = Category(name="Social", position=2)
        db_session.add(cat)
        db_session.commit()
        d = cat.to_dict()
        assert d["name"] == "Social"
        assert d["position"] == 2
        assert "id" in d
        assert "created_at" in d


class TestLinkModel:
    def test_create_link(self, db_session):
        cat = Category(name="News")
        db_session.add(cat)
        db_session.commit()
        link = Link(name="HN", url="https://news.ycombinator.com", category_id=cat.id)
        db_session.add(link)
        db_session.commit()
        assert link.id is not None
        assert link.category_id == cat.id

    def test_link_to_dict(self, db_session):
        cat = Category(name="Search")
        db_session.add(cat)
        db_session.commit()
        link = Link(name="Google", url="https://google.com", category_id=cat.id)
        db_session.add(link)
        db_session.commit()
        d = link.to_dict()
        assert d["name"] == "Google"
        assert d["url"] == "https://google.com"

    def test_cascade_delete(self, db_session):
        cat = Category(name="Temp")
        db_session.add(cat)
        db_session.commit()
        db_session.add(Link(name="L1", url="https://a.com", category_id=cat.id))
        db_session.add(Link(name="L2", url="https://b.com", category_id=cat.id))
        db_session.commit()
        assert Link.query.count() == 2
        db_session.delete(cat)
        db_session.commit()
        assert Link.query.count() == 0
