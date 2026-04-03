import type { Browser } from 'webdriverio';
import { expect } from '@playwright/test';

/**
 * 클릭 실패해도 테스트를 멈추지 않고 다음 단계 진행
 * @param driver WebDriverIO Browser 인스턴스
 * @param selector 클릭할 요소의 셀렉터 (XPath, CSS 등)
 * @param timeout 대기 시간 (밀리초, 기본 3초)
 * @returns 클릭 성공 여부
 */
export async function clickPass(
  driver: Browser,
  selector: string,
  timeout = 3000
): Promise<boolean> {
  try {
    const el = await driver.$(selector);
    await el.waitForDisplayed({ timeout });
    await el.click();
    console.log(`Clicked element: ${selector}`);
    return true;
  } catch (error) {
    console.warn(`Failed to click element: ${selector}`, error instanceof Error ? error.message : String(error));
    return false;
  }
}

/**
 * 요소가 화면에 표시되는지 검증
 * @param driver WebDriverIO Browser 인스턴스
 * @param xpath 대상 XPath
 * @param timeout 대기 시간 (밀리초, 기본 50초)
 */
export async function expectVisible(
  driver: Browser,
  xpath: string,
  timeout = 50000
): Promise<void> {
  const el = await driver.$(xpath);
  await el.waitForDisplayed({ timeout });
  expect(await el.isDisplayed()).toBeTruthy();
}

/**
 * 좌표 클릭 함수
 * @param driver WebDriverIO Browser 인스턴스
 * @param x X 좌표
 * @param y Y 좌표
 */
export async function tapOptional(
  driver: Browser,
  x: number,
  y: number
): Promise<void> {
  try {
    await driver.performActions([
      {
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x, y },
          { type: 'pointerDown', button: 0 },
          { type: 'pointerUp', button: 0 }
        ]
      }
    ]);
    console.log(`Tapped at coordinates: (${x}, ${y})`);
  } catch (error) {
    console.warn(`Optional tap skipped: (${x}, ${y})`, error instanceof Error ? error.message : String(error));
  }
}

/**
 * 스크롤하면서 요소가 보일 때까지 탐색
 * @param driver WebDriverIO Browser 인스턴스
 * @param xpath 찾을 XPath
 * @param maxScroll 최대 스크롤 횟수
 * @returns 찾은 요소
 */
export async function scrollUntilElement(
  driver: Browser,
  xpath: string,
  maxScroll = 10
): Promise<any> {
  for (let i = 0; i < maxScroll; i++) {
    const el = await driver.$(xpath);

    const exists = await el.isExisting().catch(() => false);
    if (exists) {
      const displayed = await el.isDisplayed().catch(() => false);
      if (displayed) {
        return el;
      }
    }

    await driver.execute(() => {
      window.scrollBy(0, 500);
    });

    await driver.pause(1000);
  }

  throw new Error(`Element not found after scrolling: ${xpath}`);
}

export async function scrollUntilElementAos(
  driver: Browser,
  xpath: string,
  maxScroll = 10
): Promise<any> {
  for (let i = 0; i < maxScroll; i++) {
    const el = await driver.$(xpath);

    const exists = await el.isExisting().catch(() => false);
    if (exists) {
      try {
        await driver.execute((elem: HTMLElement) => {
          elem.scrollIntoView({ block: 'center', behavior: 'auto' });
        }, el);
        await driver.pause(500);
      } catch {}

      const displayed = await el.isDisplayed().catch(() => false);
      if (displayed) {
        return el;
      }
    }

    await driver.execute(() => {
      const scrollingElement =
        document.scrollingElement ||
        document.documentElement ||
        document.body;
      scrollingElement.scrollTop += 700;
    });

    await driver.pause(700);
  }

  throw new Error(`Element not found after scrolling: ${xpath}`);
}

/**
 * 현재 사용 가능한 최신 WEBVIEW 컨텍스트 찾기
 * @param driver WebDriverIO Browser 인스턴스
 * @param retry 재시도 횟수
 * @returns 최신 WEBVIEW 컨텍스트명
 */
export async function getLatestWebviewContext(
  driver: Browser,
  retry = 10
): Promise<string> {
  for (let i = 0; i < retry; i++) {
    const contexts = (await driver.getContexts()) as string[];
    const webviewContexts = contexts.filter((c) => c.startsWith('WEBVIEW_'));
    
    console.log(`웹뷰 로그@@@@@@@@@@@@@@@@@@@@@@@@@@@@ : webviewContexts `, webviewContexts);
    if (webviewContexts.length > 0) {
      // 가장 최근에 생성된 웹뷰는 배열의 마지막 요소
      // (생성 순서대로 정렬되어 있다고 가정)
      const latestContext = webviewContexts.at(-1)!;
      console.log(`Available contexts: ${contexts.join(', ')}`);
      console.log(`Selected WEBVIEW context: ${latestContext}`);
      return latestContext;
    }

    console.log(`Retry ${i + 1}/${retry}: No WEBVIEW context found yet`);
    await driver.pause(1000);
  }

  throw new Error('WEBVIEW context not found');
}

export async function getLatestWebviewContextAos(
  driver: Browser,
  retry = 10
): Promise<string> {
  for (let i = 0; i < retry; i++) {
    const contexts = (await driver.getContexts()) as string[];
    const webviewContexts = contexts.filter((c) => c.startsWith('WEBVIEW_ch'));
    
    console.log(`웹뷰 로그@@@@@@@@@@@@@@@@@@@@@@@@@@@@ : webviewContexts `, webviewContexts);
    if (webviewContexts.length > 0) {
      // 가장 최근에 생성된 웹뷰는 배열의 마지막 요소
      // (생성 순서대로 정렬되어 있다고 가정)
      const latestContext = webviewContexts.at(-1)!;
      console.log(`Available contexts: ${contexts.join(', ')}`);
      console.log(`Selected WEBVIEW context: ${latestContext}`);
      return latestContext;
    }

    console.log(`Retry ${i + 1}/${retry}: No WEBVIEW context found yet`);
    await driver.pause(1000);
  }

  throw new Error('WEBVIEW context not found');
}

/**
 * 네이티브 컨텍스트로 전환
 * @param driver WebDriverIO Browser 인스턴스
 */
export async function switchToNative(driver: Browser): Promise<void> {
  await driver.switchContext('NATIVE_APP');
}

/**
 * WEBVIEW로 복귀
 * preferredContext가 있으면 우선 복귀 시도, 없으면 최신 WEBVIEW로 복귀
 * @param driver WebDriverIO Browser 인스턴스
 * @param preferredContext 이전 WEBVIEW 컨텍스트
 * @param retry 재시도 횟수
 * @returns 복귀한 WEBVIEW 컨텍스트명
 */
export async function switchBackToWebview(
  driver: Browser,
  preferredContext?: string,
  retry = 10
): Promise<string> {
  function extractNumber(ctx: string): number {
    const match = ctx.match(/WEBVIEW_\d+\.(\d+)/);
    const value = match?.[1];
    return value ? parseInt(value, 10) : 0;
  }

  for (let i = 0; i < retry; i++) {
    const contexts = (await driver.getContexts()) as string[];

    console.log('ALL CONTEXTS:', contexts);

    const webviewContexts = contexts
      .filter((c) => c.startsWith('WEBVIEW_'))
      .sort((a, b) => extractNumber(a) - extractNumber(b));

    const latest = webviewContexts.at(-1);

    if (latest) {
      console.log(`Switching to latest WEBVIEW context: ${latest}`);
      await driver.switchContext(latest);
      return latest;
    }

    console.log(`Retry ${i + 1}/${retry}: No WEBVIEW context available`);
    await driver.pause(1000);
  }

  throw new Error('Failed to switch back to WEBVIEW');
}

/**
 * Safari 허용 팝업 처리 후 다시 WEBVIEW 복귀
 * @param driver WebDriverIO Browser 인스턴스
 * @param currentWebview 현재 저장된 WEBVIEW 컨텍스트
 * @returns 복귀한 WEBVIEW 컨텍스트명
 */
export async function allowSafariPopupAndBack(
  driver: Browser,
  currentWebview?: string
): Promise<string> {
  await switchToNative(driver);

  console.log('current contexts:', await driver.getContexts());
  
  await clickPass(driver, '//XCUIElementTypeStaticText[@name="허용"]', 3000);
  await clickPass(driver, '//XCUIElementTypeButton[@name="허용"]', 3000);
  console.log('current contexts:', await driver.getContexts());
  await driver.pause(2000);

  return await switchBackToWebview(driver, currentWebview);
}

export async function allowSafariPopupAndBack2(
  driver: Browser,
  currentWebview?: string
): Promise<string> {
  await switchToNative(driver);

  console.log('current contexts:', await driver.getContexts());
  
  await clickPass(driver, '//XCUIElementTypeStaticText[@name="허용"]', 3000);
  console.log('current contexts:', await driver.getContexts());
  await driver.pause(2000);
  await (await driver.$('//XCUIElementTypeButton[@name="BackButton"]')).click();

  return await switchBackToWebview(driver, currentWebview);
}