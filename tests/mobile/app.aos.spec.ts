import { expect } from '@playwright/test';
import { test} from '../fixture/mobile';
import { clickPass } from '../utils/clickHelpers';

test('Tworld 앱 실행 후 웹뷰 전환 및 동작 검증', async ({ driver }) => {
  // 1. Tworld 앱 활성화
  await driver.activateApp('Com.sktelecom.minit.ad.stg');

  // 2. 비로그인 상태에서 넛징 팝업 메시지 클릭
  // const nudgePopup = await driver.$('//android.view.ViewGroup[@resource-id="Com.sktelecom.minit.ad.stg:id/nudgeMsgLayout"]');

  await driver.pause(5000);
  const centerButton = driver.$('//android.view.View[@resource-id="Com.sktelecom.minit.ad.stg:id/centerButton"]');
  await centerButton.click();

  // 추천버튼
  // const nudgePopup = await driver.$('//android.view.ViewGroup[@resource-id="Com.sktelecom.minit.ad.stg:id/nudgeMsgLayout"]');
  // await clickPass(driver, '//android.view.View[@resource-id="Com.sktelecom.minit.ad.stg:id/centerButton"]');
  // await clickPass(driver, '//android.view.ViewGroup[@resource-id="Com.sktelecom.minit.ad.stg:id/nudgeMsgLayout"]');

  // 3. 로그인 페이지 텍스트 확인
  // const loginPageText = await driver.$('//android.widget.TextView[@text="T ID로 T world에 로그인해 보세요"]');
  // expect(await loginPageText.isDisplayed()).toBeTruthy();

  // 4. 등록된 계정 선택 버튼 클릭
  // const accountBtn = await driver.$('//android.widget.Button[@text="본인 확인된 T ID pleasep@naver.com 010-8832-0456 로 로그인"]');
  await clickPass(driver, '//android.widget.Button[@text="본인 확인된 T ID pleasep@naver.com 010-8832-0456 로 로그인"]');

  // 5. WEBVIEW 컨텍스트로 전환
  const contexts = await driver.getContexts() as string[];
  const webviewContext = contexts.find(c => c.includes('WEBVIEW_Com.sktelecom.minit.ad.stg'));
  expect(webviewContext).toBeTruthy();    // 웹뷰 컨텍스트가 존재하는지 확인
  await driver.switchContext(webviewContext!);

  // 6. 웹뷰 내 알림 권한 레이어 진입 확인
  // const aiLayerMsg = await driver.$('//a[@area="layer_push" and normalize-space(.)="기기 설정"]');
  // expect(await aiLayerMsg.isDisplayed()).toBeTruthy();

  // 7. 푸시 알림 닫기 버튼 클릭
  // const pushCloseBtn = await driver.$('//div[@area="layer_push"]//button[@type="button" and @title="닫기"]');
  // await pushCloseBtn.click();
                    
  const popupClose = driver.$('//button[contains(@class,"btn_close")]');
  await popupClose.click();
  

});