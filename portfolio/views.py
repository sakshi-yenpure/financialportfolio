from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Portfolio
from .serializers import PortfolioSerializer
from stock.serializers import StockSerializer
from stock.models import Stock


class PortfolioViewSet(viewsets.ModelViewSet):
    queryset = Portfolio.objects.all()
    serializer_class = PortfolioSerializer
    permission_classes = [permissions.IsAuthenticated]
    lookup_field = "pkey"

    @action(detail=True, methods=["get"])
    def stocks(self, request, pkey=None):
        qs = Stock.objects.filter(portfolio_id=pkey)
        return Response(StockSerializer(qs, many=True).data)

