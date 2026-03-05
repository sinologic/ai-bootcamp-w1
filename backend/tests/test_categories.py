from app.models import Category, Link
from app.extensions import db


class TestCategoryRoutes:
    def test_list_empty(self, client):
        resp = client.get("/api/categories")
        assert resp.status_code == 200
        assert resp.get_json() == []

    def test_create_category(self, client):
        resp = client.post("/api/categories", json={"name": "Dev Tools"})
        assert resp.status_code == 201
        data = resp.get_json()
        assert data["name"] == "Dev Tools"
        assert "id" in data

    def test_create_missing_name(self, client):
        resp = client.post("/api/categories", json={})
        assert resp.status_code == 400
        assert "error" in resp.get_json()

    def test_create_duplicate(self, client):
        client.post("/api/categories", json={"name": "Dup"})
        resp = client.post("/api/categories", json={"name": "Dup"})
        assert resp.status_code == 409

    def test_delete_category(self, client):
        resp = client.post("/api/categories", json={"name": "ToDelete"})
        cat_id = resp.get_json()["id"]
        resp = client.delete(f"/api/categories/{cat_id}")
        assert resp.status_code == 200

    def test_delete_not_found(self, client):
        resp = client.delete("/api/categories/9999")
        assert resp.status_code == 404

    def test_list_includes_links(self, client, db_session):
        resp = client.post("/api/categories", json={"name": "WithLinks"})
        cat_id = resp.get_json()["id"]
        db_session.add(Link(name="L", url="https://x.com", category_id=cat_id))
        db_session.commit()
        resp = client.get("/api/categories")
        cats = resp.get_json()
        assert len(cats[0]["links"]) == 1
