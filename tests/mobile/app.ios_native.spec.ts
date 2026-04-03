import { expect } from '@playwright/test';
import { test } from '../fixture/mobile';
import { clickPass, expectVisible, tapOptional } from '../utils/clickHelpers';

test('Tworld Native AI 추천 넛징 시나리오', async ({ driver }) => {

  // 앱 실행
  await driver.activateApp('com.sktelecom.miniTworld');
  // await driver.activateApp('com.sktelecom.miniTworld.ad.stg');

  // 넛징 배너 선택
  // await clickPass(driver,
  //   '//XCUIElementTypeApplication[@name="[TSTG]  world"]/XCUIElementTypeWindow[1]/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeOther[3]/XCUIElementTypeOther[9]/XCUIElementTypeOther/XCUIElementTypeLink'
  // );



  // await driver.$('//XCUIElementTypeButton[@name="MY"]').click();


  //XCUIElementTypeButton[@name="icon_ai_button"]

await driver.$('//XCUIElementTypeButton[@name="icon_ai_button"]').click();
await driver.pause(4000);
await driver.$('//XCUIElementTypeButton[@name="서비스 종료"]').click();
// await driver.pause(1000);
await driver.$('//XCUIElementTypeOther[@name="메뉴 탭"]').click();
// await driver.pause(1000);
await driver.$('//XCUIElementTypeOther[@name="홈 탭"]').click();
// await driver.pause(1000);
await driver.$('//XCUIElementTypeOther[@name="메뉴 탭"]').click();
await driver.pause(1000);
await driver.$('//XCUIElementTypeOther[@name="홈 탭"]').click();
await driver.pause(1000);


  // await driver.$('//XCUIElementTypeOther[@name="메뉴선택"]').click();
  // await driver.$('//XCUIElementTypeLink[@name="보관함 열기 MY"]').click();
  // await driver.$('//XCUIElementTypeButton[@name="오늘 0분 전 히스토리 접기"]').click();
  // await clickPass(driver, '//XCUIElementTypeOther[@name="히스토리 채널 선택"]', 50000);
  // await driver.$('//XCUIElementTypeButton[@name="T 다이렉트샵"]').click();

  




  

  

});