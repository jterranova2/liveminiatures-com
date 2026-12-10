"""Check the camera contract through public Gallery routes in Chromium.

Run with Python and Playwright installed. Use --base http://127.0.0.1:8000 for a
local Gallery worktree. The airport routes exercise their real Portfolio frames.
The browser only instruments scene controllers in its own test context.
"""
import argparse
import math
import re
from playwright.sync_api import sync_playwright

ROUTES = ("cali", "sf", "sacramento", "port", "ewr", "sjc")
TOP = {
    "cali": '[data-cam-mode="top"]', "sf": '[data-sf-camera="top"]',
    "sacramento": '[data-camera="top"]',
}
CONTROLLER = re.compile(r"this\.target0\s*=\s*this\.target\.clone\(\)")
SNAPSHOT = """() => {
  const c = window.cameraCheck;
  return {
    mouse: c.mouseButtons, touch: c.touches, zoom: c.object.zoom,
    polar: c.getPolarAngle(), azimuth: c.getAzimuthalAngle(),
    target: c.target.toArray(), rotate: c.enableRotate
  };
}"""


def instrument(route):
    response = route.fetch(timeout=30000)
    src = response.text()
    changed = CONTROLLER.sub(
        r"(globalThis.cameraChecks ||= []).push(this), \g<0>", src
    )
    if src == changed:
        route.fulfill(response=response)
        return
    route.fulfill(response=response, body=changed)


def drag(page, x, y, button, dx=60, dy=32):
    page.mouse.move(x, y)
    page.mouse.down(button=button)
    page.mouse.move(x + dx, y + dy, steps=4)
    page.mouse.up(button=button)
    page.wait_for_timeout(350)


def choose_surface(page, frame, offset):
    frame.wait_for_function("""() => {
      window.cameraCheck = (window.cameraChecks || []).find(c => {
        const el = c.domElement;
        return el?.isConnected && el.getBoundingClientRect().width > innerWidth / 2;
      });
      return Boolean(window.cameraCheck);
    }""", timeout=24000)
    point = frame.evaluate("""() => {
      const el = cameraCheck.domElement;
      for (const sy of [.55, .67, .45, .72, .79]) {
        for (const sx of [.47, .61, .35, .22, .71]) {
          const x = innerWidth * sx, y = innerHeight * sy;
          if (document.elementFromPoint(x, y) === el) return [x, y];
        }
      }
    }""")
    assert point, "No unobscured map target"
    return round(point[0] + offset[0]), round(point[1] + offset[1])


def snapshot(frame):
    return frame.evaluate(SNAPSHOT)


def movement(a, b):
    return math.dist(a["target"], b["target"])


def angles(a, b):
    return abs(a["polar"] - b["polar"]) + abs(a["azimuth"] - b["azimuth"])


def check_california_pin(page, touch):
    page.goto(page.url.split("?")[0] + "?preset=bay", wait_until="domcontentloaded")
    page.wait_for_selector("#cal-stage[data-ready=true]", timeout=28000)
    pin = page.locator('a.cal-pin[href="/sf/"]')
    pin.wait_for(state="visible", timeout=12000)
    page.wait_for_timeout(850)
    with page.expect_navigation(wait_until="commit", timeout=12000):
        if touch:
            pin.tap()
        else:
            pin.click()
    assert "/sf/" in page.url


def check(browser, base, route, touch):
    ctx = browser.new_context(
        viewport={"width": 390 if touch else 1280, "height": 844 if touch else 800},
        reduced_motion="reduce", is_mobile=touch, has_touch=touch,
    )
    try:
        ctx.route(re.compile(r"/(?:OrbitControls|(?:scene|index|sacramento|ewr|sjc)-[^/?]+)\.js(?:\?.*)?$"), instrument)
        page = ctx.new_page()
        page.goto(f"{base}/{route}/", wait_until="domcontentloaded", timeout=26000)
        frame, offset = page.main_frame, (0, 0)
        if route in {"ewr", "sjc"}:
            iframe = page.locator("iframe.lm-embedded-map").element_handle(timeout=15000)
            frame = iframe.content_frame()
            rect = iframe.bounding_box()
            offset = rect["x"], rect["y"]
        if route == "cali":
            frame.wait_for_selector("#cal-stage[data-ready=true]", timeout=28000)
        x, y = choose_surface(page, frame, offset)
        page.wait_for_timeout(3100 if route == "sacramento" else 1250)
        start = snapshot(frame)
        if not touch:
            assert frame.evaluate("""() => {
              const e = () => new MouseEvent('contextmenu', {bubbles: true, cancelable: true});
              return !cameraCheck.domElement.dispatchEvent(e()) && document.body.dispatchEvent(e());
            }"""), "Expected context menu suppression on the map only"
        assert start["mouse"] == {"LEFT": 2, "MIDDLE": 1, "RIGHT": 0}, start
        assert start["touch"]["ONE"] == 1, start
        if touch:
            cdp = ctx.new_cdp_session(page)
            cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x, "y": y}]})
            try:
                cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x + 52, "y": y + 22}]})
            finally:
                cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
            page.wait_for_timeout(350)
            panned = snapshot(frame)
            assert movement(start, panned) > 0.01 and angles(start, panned) < 0.02, (start, panned)
            if route == "sacramento":
                move = frame.locator("#lm-move")
                move.click(timeout=5000)
                alternative = snapshot(frame)
                assert alternative["mouse"] == start["mouse"] and alternative["touch"]["ONE"] == 0, alternative
            if route == "cali":
                check_california_pin(page, True)
            print(route, "phone pan and fixed bindings", flush=True)
            return

        drag(page, x, y, "left")
        left = snapshot(frame)
        assert movement(start, left) > 0.01 and angles(start, left) < 0.02, (start, left)
        drag(page, x, y, "right")
        right = snapshot(frame)
        assert angles(left, right) > 0.02, (left, right)
        page.mouse.move(x, y)
        page.mouse.wheel(0, -250)
        page.wait_for_timeout(350)
        assert snapshot(frame)["zoom"] > right["zoom"]
        if route in TOP:
            frame.locator(TOP[route]).click(timeout=10000)
            frame.wait_for_function("cameraCheck.getPolarAngle() < .075", timeout=10000)
            page.wait_for_timeout(850)
            flat = snapshot(frame)
            x, y = choose_surface(page, frame, offset)
            drag(page, x, y, "right")
            after = snapshot(frame)
            assert not after["rotate"] and abs(flat["polar"] - after["polar"]) < .01, (flat, after)
        reset = frame.locator("#cal-reset-view, #home")
        if reset.count():
            reset.first.click(timeout=10000)
            page.wait_for_timeout(900)
            home = snapshot(frame)
            assert angles(start, home) < 0.12 and abs(start["zoom"] - home["zoom"]) < .08, (start, home)
        if route == "cali":
            check_california_pin(page, False)
        print(route, "desktop pan, orbit, wheel", "top-down" if route in TOP else "", "reset" if reset.count() else "", flush=True)
    finally:
        ctx.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", default="https://liveminiatures.com")
    parser.add_argument("--touch", action="store_true")
    parser.add_argument("routes", nargs="*", default=ROUTES, metavar="route")
    args = parser.parse_args()
    failures = 0
    with sync_playwright() as playwright:
        options = {"args": ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]}
        try:
            browser = playwright.chromium.launch(**options)
        except Exception:
            browser = playwright.chromium.launch(channel="msedge", **options)
        for route in args.routes:
            try:
                check(browser, args.base.rstrip("/"), route, args.touch)
            except Exception as error:
                print(route, "FAIL", error, flush=True)
                failures += 1
        browser.close()
    raise SystemExit(bool(failures))


if __name__ == "__main__":
    main()
