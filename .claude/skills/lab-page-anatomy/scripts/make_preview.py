# 목록 카드 미리보기: 화면 캡처 PNG → 480×270 webp base64 data URI (표준 출력)
# py make_preview.py 캡처.png > preview.txt   (캡처는 1280×720 정도의 첫 화면 권장)
import base64, io, sys
from PIL import Image

im = Image.open(sys.argv[1]).convert("RGB")
w, h = im.size
tw = min(w, h * 16 // 9)  # 가운데 16:9로 자름
th = tw * 9 // 16
left, top = (w - tw) // 2, 0
im = im.crop((left, top, left + tw, top + th)).resize((480, 270), Image.LANCZOS)
buf = io.BytesIO()
im.save(buf, "WEBP", quality=72)
print("data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode())
