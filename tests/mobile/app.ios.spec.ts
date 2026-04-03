import { expect } from '@playwright/test';
import { test} from '../fixture/mobile';
import { clickPass, expectVisible, tapOptional } from '../utils/clickHelpers';

test('Tworld 앱 실행 후 웹뷰 전환 및 동작 검증', async ({ driver }) => {
  
  // 1. Tworld 앱 활성화
  await driver.activateApp('com.sktelecom.miniTworld.ad.stg');

  // 2. 비로그인 상태에서 넛징 팝업 메시지 클릭
  // 72_ST_비로그인_넛징(하단팝업 메시지)선택
  await driver.$('//XCUIElementTypeApplication[@name="[STG] T world"]/XCUIElementTypeWindow[1]/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther[3]/XCUIElementTypeOther[9]/XCUIElementTypeOther/XCUIElementTypeLink').click();
  // const nudgePopup = await driver.$('//XCUIElementTypeApplication[@name="[STG] T world"]/XCUIElementTypeWindow[1]/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther[3]/XCUIElementTypeOther[9]/XCUIElementTypeOther/XCUIElementTypeLink');
  // await nudgePopup.click();

  //3초 대기
  await driver.pause(3000);


  //로그인 iOS팝업 계속 클릭
  await tapOptional(driver, 285, 564);

  // 사용자위치 앱을 사용하는 동안 허용
  await tapOptional(driver, 220, 665);

  //72_RE_TID 로그인 페이지 확인
  await expectVisible(driver, '//XCUIElementTypeStaticText[@name="로그인해 보세요"]');
  //72_ST_비로그인_등록된 계정 선택
  await driver.$('//XCUIElementTypeButton[@name="본인 확인된 T ID pleasep@naver.com 010-8832-0456 로 로그인"]').click();

  // 5. WEBVIEW 컨텍스트로 전환
  const contexts = await driver.getContexts() as string[];
  const webviewContexts = contexts.filter(c => c.startsWith('WEBVIEW_'));

  const latestContext = webviewContexts[webviewContexts.length - 1] as string;
  console.log("tarGetContext : " +  latestContext);

  expect(latestContext).toBeTruthy();    // 웹뷰 컨텍스트가 존재 확인
  await driver.switchContext(latestContext);
  console.log("latestContext : " +  latestContext);

  //우측 상단 X 버튼 클릭
  await driver.$('//button[@type="button" and @aria-label="서비스 종료"]').click();
  


                    
  // const popupClose = driver.$('//button[contains(@class,"btn_close")]');
  // await popupClose.click();
  

});