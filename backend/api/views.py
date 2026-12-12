from django.http import JsonResponse

ITEMS = [
    {'id': 1, 'name': 'demo'},
    {'id': 2, 'name': 'cicd'},
]


def health(request):
    return JsonResponse({'status': 'ok', 'service': 'test-cicd-backend'})


def items(request):
    return JsonResponse({'items': ITEMS})
