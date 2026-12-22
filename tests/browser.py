"""Smoke-test the 12 local tools in Chromium using only synthetic inputs.

Pass a live HTTPS URL to exercise offline reload and processing via a service worker.
Without arguments, serve the built docs entirely through Playwright's request interception.
"""
import io
import json
import mimetypes
import os
import sys
from pathlib import Path
from urllib.parse import urlsplit

from PIL import Image
from playwright.sync_api import sync_playwright
from pypdf import PdfReader
import zxingcpp

root = Path(__file__).resolve().parents[1] / 'docs'
live = len(sys.argv) > 1
url = sys.argv[1] if live else 'https://local.test/'
pw = sync_playwright().start()
browser = pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'), headless=True)
ctx = browser.new_context(service_workers='allow' if live else 'block')
page = ctx.new_page()
page.set_default_timeout(8000)
errors, requests = [], []
page.on('pageerror', lambda e: errors.append(str(e)))
ctx.on('request', lambda r: requests.append((r.url,r.method)) if r.url.startswith('http') else None)


def handle(route):
    path = urlsplit(route.request.url).path.strip('/') or 'index.html'
    f = (root / path).resolve()
    if not f.is_relative_to(root) or not f.is_file():
        return route.abort()
    mime = 'text/javascript' if f.suffix in ['.mjs','.js'] else mimetypes.guess_type(path)[0]
    route.fulfill(path=str(f), content_type=mime)


if not live:
    ctx.route('**/*', handle)
page.goto(url)
if live:
    page.wait_for_function("document.getElementById('offline').textContent.includes('Ready offline')", timeout=30000)
    ctx.set_offline(True)
    page.reload()
    page.wait_for_selector('.card')
    print('Reloaded with the browser offline.')
assert page.locator('.card').count() == 12, errors


def click(selector):
    page.locator(selector).first.click()


def open_tool(tool, files=None):
    click('a[href="#'+tool+'"]')
    page.wait_for_selector('dialog[open]')
    if files:
        page.set_input_files('#file', files)


def close():
    page.keyboard.press('Escape')
    page.wait_for_selector('dialog', state='hidden')


def output():
    click('#run')
    page.wait_for_selector('#result button, #status.error')
    assert page.locator('#result button').count(), page.inner_text('#status')
    with page.expect_download() as dl:
        click('#result button')
    data = dl.value.path().read_bytes()
    print(dl.value.suggested_filename, len(data))
    close()
    return data


def pdf_output():
    return PdfReader(io.BytesIO(output()))


def file(name, mime, data):
    return {'name': name, 'mimeType': mime, 'buffer': data}


for width in [320, 390, 768, 1024, 1440]:
    page.set_viewport_size({'width':width, 'height':900})
    assert page.evaluate('document.documentElement.scrollWidth') == width
click('[data-star="resize"]')
click('#favorites')
assert page.locator('.card').count() == 1
click('#all')
page.fill('#search','csv')
assert page.locator('.card').count() == 1
page.fill('#search','')
click('#theme')
click('#theme')
open_tool('password')
assert len(page.inner_text('#password')) == 20
page.uncheck('#numbers')
assert not any(c.isdigit() for c in page.inner_text('#password'))
close()
open_tool('qr')
page.fill('#text','LocalKit / café')
result = zxingcpp.read_barcode(Image.open(io.BytesIO(output())))
assert result is not None and result.bytes == 'LocalKit / café'.encode()
open_tool('csv',file('records.csv','text/csv',b'id,name\n01,"Shah, Harshil"\n'))
assert json.loads(output()) == [{'id':'01','name':'Shah, Harshil'}]

image = Image.new('RGB',(600,300),'purple')
exif = Image.Exif()
exif[271] = 'Test Camera'
buf = io.BytesIO()
image.save(buf, format='JPEG', exif=exif)
photo = file('fixture.jpg','image/jpeg',buf.getvalue())
for name in ['clean','resize','convert','compress-image']:
    open_tool(name, photo)
    if name == 'resize':
        page.fill('#width','150')
    if name == 'convert':
        page.select_option('#format','webp')
    result = Image.open(io.BytesIO(output()))
    assert result.size == ((150,75) if name=='resize' else (600,300))
    assert 271 not in result.getexif()
    if name == 'convert':
        assert result.format == 'WEBP'
    if name == 'compress-image':
        assert result.format == 'JPEG'
open_tool('images-pdf',[photo,photo])
assert len(pdf_output().pages) == 2

raw = page.evaluate("""async () => {
  const pdf=await PDFLib.PDFDocument.create();
  for(const n of ['One','Two'])pdf.addPage([240,300]).drawText(n,{x:20,y:140});
  return Array.from(await pdf.save());
}""")
pdf = file('two.pdf','application/pdf',bytes(raw))
open_tool('merge-pdf',[pdf,pdf])
assert len(pdf_output().pages) == 4
open_tool('split-pdf',pdf)
page.fill('#pages','9')
click('#run')
page.wait_for_selector('#status.error')
page.fill('#pages','2,1')
assert pdf_output().pages[0].extract_text().strip() == 'Two'
open_tool('rotate',pdf)
page.fill('#pages','2')
doc = pdf_output()
assert [p.rotation for p in doc.pages] == [0,90]
for mode in ['compact','balanced','small']:
    open_tool('compress-pdf',pdf)
    page.select_option('#mode',mode)
    doc = pdf_output()
    assert len(doc.pages)==2
    if mode == 'compact':
        assert doc.pages[0].extract_text().strip() == 'One'
    else:
        assert doc.pages[0].images[0].image.convert('L').getextrema()[0] < 100
assert not errors,errors
assert all(method=='GET' and u.startswith(url) and '?' not in u for u,method in requests)
print('All 12 tools passed. Only same-site GET requests were observed.')
browser.close()
pw.stop()
