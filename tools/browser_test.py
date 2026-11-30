from playwright.sync_api import sync_playwright
from pathlib import Path
p=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1440,'height':1000},accept_downloads=True)
 errors=[]; requests=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.on('request',lambda r: requests.append(r.url))
 page.set_content((p/'StudyAssist.html').read_text())
 page.click('#generate'); assert page.locator('#error').is_visible()
 page.click('#example'); page.click('#generate'); assert page.locator('#summary li').count()==5
 assert 'Generated 5' in page.locator('#status').inner_text()
 page.screenshot(path=str(p/'screenshots/01-study-guide.png'),full_page=True)
 page.click('[data-view=cards]'); page.click('#reveal'); assert page.locator('#reveal').get_attribute('aria-expanded')=='true'; assert page.locator('#card-answer').inner_text()=='Photosynthesis'
 page.screenshot(path=str(p/'screenshots/02-flashcards.png'),full_page=True)
 page.click('#next'); assert page.locator('#reveal').get_attribute('aria-expanded')=='false'; assert not page.locator('#card-answer').is_visible()
 page.click('[data-view=quiz]');
 answers=page.evaluate("data.questions.map(q=>q.answer)")
 for i,a in enumerate(answers): page.fill(f'#answer-{i}',a if i!=4 else 'wrong')
 page.click('#check-answers'); assert '80%' in page.locator('#feedback').inner_text()
 page.screenshot(path=str(p/'screenshots/03-quiz-feedback.png'),full_page=True)
 with page.expect_download() as d: page.click('#export')
 assert 'STUDY GUIDE' in Path(d.value.path()).read_text()
 page.click('#reset'); assert page.locator('#notes').input_value()=='' and not page.locator('#results').is_visible()
 page.fill('#notes','<img src=x onerror=alert(1)> Plants absorb sunlight. Cells store chemical energy.'); page.click('#generate'); assert page.locator('#summary img').count()==0 and '<img' in page.locator('#summary').inner_text()
 page.fill('#notes','Energy energy energy. Cells cells cells.'); page.click('#generate'); page.click('[data-view=cards]'); assert page.locator('#reveal').is_disabled(); page.click('[data-view=quiz]'); assert page.locator('#check-answers').is_disabled()
 page.click('#example'); page.click('#generate'); page.set_viewport_size({'width':390,'height':844}); assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'); page.screenshot(path=str(p/'screenshots/04-mobile.png'),full_page=True)
 assert not errors,errors
 assert not [r for r in requests if r.startswith(('http:','https:'))],requests
 print('PASS: validation, generation/status, reveal/navigation/ARIA, quiz score, export, reset, safe text rendering, no-question guard, mobile layout, no HTTP requests, no page errors')
 b.close()
