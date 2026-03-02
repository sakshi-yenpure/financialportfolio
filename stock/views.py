from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Stock
from .serializers import StockSerializer
from eda.first import opportunity_series
from django.db import IntegrityError
from django.db.models import Q


class StockViewSet(viewsets.ModelViewSet):
    queryset = Stock.objects.select_related("portfolio").all()
    serializer_class = StockSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = super().get_queryset()
        portfolio = self.request.query_params.get("portfolio")
        if portfolio:
            qs = qs.filter(portfolio_id=portfolio)
        return qs

    @action(detail=True, methods=["get"])
    def opportunity(self, request, pk=None):
        stock = self.get_object()
        series = opportunity_series(stock.ticker)
        return Response({"ticker": stock.ticker, "series": series})

    @action(detail=False, methods=["get"], url_path="yf")
    def yf(self, request):
        sector = request.query_params.get("sector", "").lower()
        data = []
        try:
            import yfinance as yff
            tickers_map = {
                "automobile": ["TATAMOTORS.NS", "MARUTI.NS", "M&M.NS", "HEROMOTOCO.NS", "BAJAJ-AUTO.NS", "EICHERMOT.NS", "ASHOKLEY.NS", "TVSMOTOR.NS", "BOSCHLTD.NS", "APOLLOTYRE.NS", "MRF.NS", "CEATLTD.NS", "BHARATFORG.NS", "AMARAJABAT.NS", "EXIDEIND.NS", "TATASTEEL.NS", "JBMAUTO.NS", "SAMIL.NS", "SUBROS.NS", "SUPRAJIT.NS"],
                "banking": ["HDFCBANK.NS", "SBIN.NS", "ICICIBANK.NS", "KOTAKBANK.NS", "AXISBANK.NS", "YESBANK.NS", "PNB.NS", "BANKBARODA.NS", "IDFCFIRSTB.NS", "INDUSINDBK.NS", "FEDERALBNK.NS", "RBLBANK.NS", "AUBANK.NS", "BANDHANBNK.NS", "CANBK.NS", "IOB.NS", "UCOBANK.NS", "UNIONBANK.NS", "KARURVYSYA.NS", "DCBBANK.NS"],
                "finance": ["BAJFINANCE.NS", "HDFCLIFE.NS", "SBICARD.NS", "ICICIPRULI.NS", "ICICIGI.NS", "HDFCAMC.NS", "BAJAJFINSV.NS", "CHOLAFIN.NS", "MUTHOOTFIN.NS", "MANAPPURAM.NS", "CANFINHOME.NS", "PEL.NS", "PFC.NS", "RECLTD.NS", "LICHSGFIN.NS", "IDFC.NS", "IIFL.NS", "M&MFIN.NS", "CREDITACC.NS", "SRTRANSFIN.NS"],
                "hospitality": ["INDHOTEL.NS", "EIHOTEL.NS", "LEMONTREE.NS", "MACHOTEL.NS", "CHL.NS", "HGVL.NS", "TAJGVK.NS", "BYKE.NS", "EASTSILK.NS", "MAHLOG.NS", "COX&KINGS.NS", "THOMASCOOK.NS", "SOTL.NS", "SPECIALITY.NS", "JINDHOT.NS", "ADVANIHOTR.NS", "VSTL.NS", "MAWANASUG.NS", "RAJTV.NS", "LAURUSLABS.NS", "RAJWW.NS"],
                "it": ["TCS.NS", "INFY.NS", "WIPRO.NS", "HCLTECH.NS", "TECHM.NS", "LTIM.NS", "PERSISTENT.NS", "COFORGE.NS", "MPHASIS.NS", "SONATSOFTW.NS", "LTTS.NS", "KPITTECH.NS", "TATAELXSI.NS", "BIRLASOFT.NS", "ZENSARTECH.NS", "NIITTECH.NS", "NEWGEN.NS", "HAPPSTMNDS.NS", "INTELLECT.NS", "MASTEK.NS"],
                "companies": ["RELIANCE.NS", "ITC.NS", "TITAN.NS", "ULTRACEMCO.NS", "ONGC.NS", "NTPC.NS", "POWERGRID.NS", "GRASIM.NS", "TATASTEEL.NS", "JSWSTEEL.NS", "HINDALCO.NS", "BHARTIARTL.NS", "HINDUNILVR.NS", "ASIANPAINT.NS", "BRITANNIA.NS", "NESTLEIND.NS", "ADANIENT.NS", "ADANIPORTS.NS", "LT.NS", "DMART.NS"],
            }
            tickers = tickers_map.get(sector, [])
            for t in tickers:
                info = {}
                try:
                    obj = yff.Ticker(t)
                    info = obj.info or {}
                except Exception:
                    info = {}
                name = info.get("shortName") or info.get("longName") or t
                data.append({"ticker": t, "name": name})
        except Exception:
            base = {
                "automobile": [("TATAMOTORS.NS", "Tata Motors"), ("MARUTI.NS", "Maruti Suzuki"), ("M&M.NS", "Mahindra & Mahindra"), ("HEROMOTOCO.NS", "Hero MotoCorp"), ("BAJAJ-AUTO.NS", "Bajaj Auto")],
                "banking": [("HDFCBANK.NS", "HDFC Bank"), ("SBIN.NS", "State Bank of India"), ("ICICIBANK.NS", "ICICI Bank"), ("KOTAKBANK.NS", "Kotak Bank"), ("AXISBANK.NS", "Axis Bank")],
                "finance": [("BAJFINANCE.NS", "Bajaj Finance"), ("HDFCLIFE.NS", "HDFC Life"), ("SBICARD.NS", "SBI Card"), ("CHOLAFIN.NS", "Chola Finance"), ("MUTHOOTFIN.NS", "Muthoot Finance")],
                "hospitality": [("INDHOTEL.NS", "Indian Hotels"), ("EIHOTEL.NS", "EIH"), ("LEMONTREE.NS", "Lemon Tree"), ("TAJGVK.NS", "Taj GVK"), ("BYKE.NS", "The Byke")],
                "it": [("TCS.NS", "TCS"), ("INFY.NS", "Infosys"), ("WIPRO.NS", "Wipro"), ("HCLTECH.NS", "HCL Tech"), ("TECHM.NS", "Tech Mahindra")],
                "companies": [("RELIANCE.NS", "Reliance"), ("ITC.NS", "ITC"), ("TITAN.NS", "Titan"), ("HINDUNILVR.NS", "HUL"), ("ASIANPAINT.NS", "Asian Paints")],
            }
            pairs = base.get(sector, [])
            # Ensure 20 by padding with generic entries
            for i in range(len(pairs), 20):
                pairs.append((f"{sector.upper()}{i+1}", f"{sector.title()} Co {i+1}"))
            for t, n in pairs[:20]:
                data.append({"ticker": t, "name": n})
        return Response({"items": data})

    @action(detail=False, methods=["post"], url_path="refresh_prices")
    def refresh_prices(self, request):
        portfolio = request.data.get("portfolio")
        qs = self.get_queryset()
        if portfolio:
            qs = qs.filter(portfolio_id=portfolio)
        updated = 0
        try:
            import yfinance as yff
            for stock in qs:
                try:
                    t = yff.Ticker(stock.ticker)
                    price = None
                    try:
                        price = getattr(getattr(t, "fast_info", None), "last_price", None)
                    except Exception:
                        pass
                    if price is None:
                        info = t.info or {}
                        price = info.get("currentPrice") or info.get("regularMarketPrice")
                    if price:
                        stock.price = float(price)
                        stock.save(update_fields=["price"])
                        updated += 1
                except Exception:
                    continue
        except Exception:
            pass
        return Response({"updated": updated, "count": qs.count()})
