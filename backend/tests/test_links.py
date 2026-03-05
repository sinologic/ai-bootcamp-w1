from app.models import Category
from app.extensions import db


class TestLinkRoutes:
    def _create_category(self, client, name="General"):
        resp = client.post("/api/categories", json={"name": name})
        return resp.get_json()["id"]

    def test_list_empty(self, client):
        resp = client.get("/api/links")
        assert resp.status_code == 200
        assert resp.get_json() == []

    def test_create_link(self, client):
        cat_id = self._create_category(client)
        resp = client.post("/api/links", json={
            "name": "Google", "url": "https://google.com", "category_id": cat_id,
        })
        assert resp.status_code == 201
        assert resp.get_json()["name"] == "Google"

    def test_create_missing_fields(self, client):
        resp = client.post("/api/links", json={"name": "No URL"})
        assert resp.status_code == 400

    def test_create_invalid_category(self, client):
        resp = client.post("/api/links", json={
            "name": "X", "url": "https://x.com", "category_id": 9999,
        })
        assert resp.status_code == 404

    def test_update_link(self, client):
        cat_id = self._create_category(client)
        resp = client.post("/api/links", json={
            "name": "Old", "url": "https://old.com", "category_id": cat_id,
        })
        link_id = resp.get_json()["id"]
        resp = client.put(f"/api/links/{link_id}", json={"name": "New"})
        assert resp.status_code == 200
        assert resp.get_json()["name"] == "New"

    def test_update_not_found(self, client):
        resp = client.put("/api/links/9999", json={"name": "X"})
        assert resp.status_code == 404

    def test_delete_link(self, client):
        cat_id = self._create_category(client)
        resp = client.post("/api/links", json={
            "name": "Del", "url": "https://del.com", "category_id": cat_id,
        })
        link_id = resp.get_json()["id"]
        resp = client.delete(f"/api/links/{link_id}")
        assert resp.status_code == 200

    def test_filter_by_category(self, client):
        cat1 = self._create_category(client, "Cat1")
        cat2 = self._create_category(client, "Cat2")
        client.post("/api/links", json={
            "name": "A", "url": "https://a.com", "category_id": cat1,
        })
        client.post("/api/links", json={
            "name": "B", "url": "https://b.com", "category_id": cat2,
        })
        resp = client.get(f"/api/links?category_id={cat1}")
        links = resp.get_json()
        assert len(links) == 1
        assert links[0]["name"] == "A"
