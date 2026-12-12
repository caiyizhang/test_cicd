from django.test import TestCase


class ApiTests(TestCase):
    def test_health(self):
        response = self.client.get('/api/health')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['status'], 'ok')

    def test_items(self):
        response = self.client.get('/api/items')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.json()['items']), 2)
