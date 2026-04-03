import { expect } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();
import { test } from '../fixture/mobile';
import {
  clickPass,
  expectVisible,
  scrollUntilElement,
  getLatestWebviewContext,
  allowSafariPopupAndBack,
  allowSafariPopupAndBack2,
  switchBackToWebview
} from '../utils/clickHelpers';

test('Safari 실행 후 inapp-myshop TDS주문 테스트', async ({ driver }) => {
  const url = 'https://stg-my-shop.tworld.co.kr/main/home?linkChnlSvcId=TWD-MOB';

  // 1. iOS Chrome 실행
  await driver.activateApp('com.apple.mobilesafari');
  await driver.pause(2000);

  // 2. 주소창 클릭
  let urlBar = await driver.$('//XCUIElementTypeTextField[@name="TabBarItemTitle"]');
  await urlBar.click();
  await driver.pause(2000);
  urlBar = await driver.$('//XCUIElementTypeTextField[@name="URL"]');

  // 3. URL 입력
  await urlBar.setValue(url);

  // 4. 이동(Go/Return) 처리
  const goButton = await driver.$('//XCUIElementTypeButton[@name="Go"]');
  await goButton.click();
  await driver.pause(2000);

  // 5. WEBVIEW 컨텍스트 확인 및 전환
  let currentWebview = await getLatestWebviewContext(driver);
  console.log('tarGetContext :', currentWebview);
  expect(currentWebview).toBeTruthy();
  await driver.switchContext(currentWebview);

  // 7. 휴대폰 메뉴 클릭 (웹 DOM 기준)
  const phoneMenu = await driver.$('//a[.//span[normalize-space()="휴대폰"]]');
  await phoneMenu.waitForDisplayed({ timeout: 30000 });
  await phoneMenu.click();

  //로그인시 전체보기(예외)
  const isLoggedIn = await clickPass(
    driver,
    '(//button[contains(@class,"seller-list-btn") and .//span[normalize-space()="전체 보기"]])[2]',
    10000
  );

  // 8. 갤럭시 S26+ 클릭
  await clickPass(driver, '//span[normalize-space()="갤럭시 S26+"]', 10000);

  // 모달 팝업이 나타날 경우 확인 버튼 클릭(다시보기)
  await driver.pause(2000);
  const modal = await driver.$(
    '//div[contains(@class,"modal-dialog") and .//div[contains(@class,"paragraph") and contains(.,"다시 보시겠습니까?")]]'
  );

  if (await modal.isExisting()) {
    await (
      await modal.$('.//span[contains(@class,"group-r")]//button[normalize-space()="확인"]')
    ).click();
  }

  await (await scrollUntilElement(driver, '//button[.//span[normalize-space()="바로도착"]]')).click();

  // 10. 특장점 탭 까지 이동
  await (await scrollUntilElement(driver, './/em[normalize-space()="특장점"]')).click();

  // 11. 배송정보 입력
  const deliveryInput = await driver.$('//input[@id="_deliveryParcelName"]');

  if (await deliveryInput.isExisting()) {
    await deliveryInput.setValue(process.env.TEST_USER_NAME!);//이름
    await (await driver.$('//input[@id="_deliveryParcelPhone"]')).setValue(process.env.TEST_USER_PHONE!);//연락처
    await (await driver.$('//button[contains(.,"우편번호 검색")]')).click();
    await (await driver.$('//input[@placeholder="도로명 또는 지번 주소를 입력해주세요."]')).setValue('디큐브시티');
    await (await driver.$('//button[contains(@class,"btn-extra") and normalize-space()="검색"]')).click();
    await (await driver.$('//span[@class="street-address"]//span[@class="addr"]')).click();
    await (await driver.$('//button[contains(@class,"btn-primary") and normalize-space()="확인"]')).click();
    await (await driver.$('//input[@title="나머지 주소"]')).setValue('22층');
    await (await driver.$('//button[contains(@class,"btn-submit") and normalize-space()="확인"]')).click();
    // 알림
    await clickPass(driver, '//button[contains(@class,"btn-secondary-text") and normalize-space()="확인"]');
  }

  //선택완료
  await driver.pause(1000);
  await clickPass(driver, '//button[contains(.,"선택완료")]');
  await driver.pause(1000);

  await (await driver.$('//label[@for="_joinType2" and normalize-space()="신규가입"]')).click();

  //요금제 선택
  await (await driver.$('.//span[contains(@class,"status-unit") and normalize-space()="원/월"]')).click();

  //추가 혜택 선택
  await (await driver.$('//button[contains(@class,"benefit-select-btn") and normalize-space()="추가 혜택 선택"]')).click();
  await (await driver.$('//label[@for="_benefit00" and contains(@class,"label")]')).click();

  await driver.pause(1000);

  //할부기간 계월 선택
  await (await driver.$('//label[@for="_payType0"]')).click();

  await driver.pause(1000);

  //주문하기 클릭
  await (await driver.$('//button[contains(@class,"btn-primary") and .//span[normalize-space()="주문하기"]]')).click();

  await driver.pause(1000);

  //T gift 선택
  await (await driver.$('//span[contains(.,"T 기프트 선택하기")]')).click();

  await driver.pause(1000);

  await (await driver.$('//span[contains(.,"[Budi] 스테레오 블루투스 스피커")]')).click();

  await driver.pause(1000);

  await (await driver.$('//button[contains(@class,"btn-primary") and normalize-space()="T 기프트 선택하기"]')).click();
  await (await driver.$('//button[contains(.,"신청서 작성")]')).click();

  //유의사항 체크
  await clickPass(driver, '//label[@for="checkNotice"]');
  await clickPass(driver, '//button[@class="btn-secondary-text" and normalize-space()="계속 주문하기"]');

  //신청서 작성 페이지이동 알림 확인
  await clickPass(
    driver,
    '//button[contains(@class,"btn-secondary-text") and contains(.,"확인") and @title="새창"]'
  );

  //네이티브 스위치 후 팝업 허용 처리 및 WEBVIEW 복귀
   currentWebview = await allowSafariPopupAndBack(driver, currentWebview);
   await driver.pause(3000);

  // 12. 새창 이동 후 잠시 대기
  await driver.pause(2000);

  // 13. 새 창의 컨텍스트 확인 및 전환 필요할지도
  currentWebview = await switchBackToWebview(driver, currentWebview);
  await driver.pause(3000);//전환후 대기
  //경고 팝업 클릭
  await clickPass(driver, '//img[contains(@src,"page_content_709_65016279440148051.jpg")]');

  //화면 전환 확인
  await expectVisible(driver, '//div[contains(@class,"tab-step")]');

  //나중에git gore 안올라가게 env로 처리해야함 
  // await (await driver.$('//input[@id="ctzBiz"]')).setValue(process.env.TEST_RRN);
  await (await driver.$('//input[@id="ctzBiz"]')).setValue(process.env.TEST_USER_RRN!);//주빈번호 전체

  await (await driver.$('//span[normalize-space()="PASS 본인 인증"]/ancestor::*[self::button or self::a or self::div][1]')).click();
  await (await driver.$('//input[@id="passAuthPhoneNum"]')).setValue(process.env.TEST_USER_PHONE!);//연락처
  await (await driver.$('//label[@for="_agree1" and normalize-space()="필수 약관에 동의합니다."]')).click();

  await (await driver.$('//button[contains(@class,"btn-secondary") and @id="auth1_btnPassAuth" and contains(.,"PASS 본인인증")]')).click();
  await (await driver.$('//button[@id="auth1_btnPassAuthComplete" and contains(@class,"btn-secondary") and normalize-space()="인증완료"]')).click();
  await (await driver.$('//button[contains(@class,"btn-secondary-text") and contains(@class,"js-modal-close") and normalize-space()="확인"]')).click();

  //신원확인요청하고 한번더 눌려야할지도? 뭔 웹하나또뜸 ㅜ 
  await (await driver.$('//button[@id="auth1_faceCheckReqBtn" and contains(@class,"btn-secondary") and normalize-space()="신원 확인 요청"]')).click();
  console.log('clicked auth1_faceCheckReqBtn');
  await driver.pause(5000);

  // 사파리 뒤로가기 포함 네이티브전환
  currentWebview = await allowSafariPopupAndBack2(driver, currentWebview);

  await driver.pause(3000);

  await (await driver.$('//button[@id="auth1_faceCheckResultBtn" and contains(@class,"btn-secondary") and normalize-space()="결과 확인"]')).click();

  await (await driver.$('.//input[@id="scrbHopePhoneNum1"]')).setValue('1234');
  await (await driver.$('.//input[@id="scrbHopePhoneNum2"]')).setValue('1234');

  //다음버튼 까지 스크롤하기
  await (await scrollUntilElement(
    driver,
    '//button[@id="btnAuthNext" and contains(@class,"btn-primary") and normalize-space()="다음"]'
  )).click();

  //비로그인 이메일 입력
  if (!isLoggedIn) {
    await (await driver.$('.//input[@id="emailAddr"]')).setValue('yunsh0712@naver.com');
  }
  
  await (await driver.$('//button[@id="btnAuthNext" and contains(@class,"btn-primary") and normalize-space()="다음"]')).click();

  //네이티브 스위치 후 팝업 허용 처리 및 WEBVIEW 복귀
  currentWebview = await allowSafariPopupAndBack(driver, currentWebview);
  await driver.pause(3000);

  // 1.은행 select 클릭
  await (await driver.$('//select[@id="bill_bank_cd"]')).click();
  // 2.은행 option 클릭
  await (await driver.$('//option[@value="020"]')).click();
  // 3.계좌번호 입력
  await (await driver.$('//input[@id="bill_bank"]')).setValue(process.env.TEST_USER_BANK_NUMBER!);
  // 4. 예금주 입력
  await (await driver.$('//input[@id="bill_bank_depositor_nm"]')).setValue(process.env.TEST_USER_NAME!);
  // 5. 주민등록번호 입력 
  await (await driver.$('//input[@id="bill_bank_depositor_jumin1"]')).setValue(process.env.RRN_FRONT!);
  // 6. 주민등록번호 뒤 1자리 입력
  await (await driver.$('//input[@id="bill_bank_depositor_jumin2"]')).setValue(process.env.RRN_BACK_ONE!);
  // 7. 유효성체크 버튼 클릭
  await (await driver.$('//button[@id="bankAuth"]')).click();
  // 8. 팝업에서 확인 버튼 클릭
  await (await driver.$('//div[contains(@class,"modal-body") and .//p[contains(.,"정상 확인되었습니다.")]]//button[normalize-space()="확인"]')).click();
  // 9. 다음 버튼 클릭
  await (await scrollUntilElement(
    driver,
    '//button[@id="btnStepNext" and contains(@class,"btn-primary") and normalize-space()="다음"]'
  )).click();

  //새창 이동 후 잠시 대기
  await driver.pause(5000);
  await (await driver.$('//button[@id="btnNext" and contains(@class,"btn-outline-primary") and normalize-space()="다음으로"]')).click();
  await (await driver.$('//label[@for="agree_all" and normalize-space()="모든 약관 및 아래 사항에 모두 동의합니다."]')).click();
  await (await driver.$('//button[@id="btnOrderPay"]')).click();//결제하기 클릭

  //네이티브 전환후 팝업 허용 처리 및 WEBVIEW 복귀
  currentWebview = await allowSafariPopupAndBack(driver, currentWebview);

  //새창 이동 후 잠시 대기
  await driver.pause(2000);
  //skpay 가있으면 선택 없으면 계좌로 하는로직해야함

  const clickedAgree = await clickPass(
    driver, '//label[@for="_agree1" and contains(.,"개인정보")]', 5000);

  if (!clickedAgree) {
    await clickPass(driver, '//label[@for="_payType2" and contains(.,"계좌 이체")]', 5000);
  }

  await (await driver.$('//button[@id="kcpPay"]')).click();//결제하기 버튼 클릭

  //여기까지 진행가능
  // await driver.pause(3000);
  // await (await driver.$('//button[@id="btn-pay"]')).click();//카드 선택후 결제하기 버튼 클릭

  //keyPad입력 pw : 135790
  // await driver.pause(5000);
  // await switchBackToWebview(driver, currentWebview);
  // await (await driver.$('//button[@id="keypad11pay-keypad-0"]')).click(); // 1
  // await driver.pause(1000);
  // await (await driver.$('//button[@id="keypad11pay-keypad-2"]')).click(); // 3
  // await driver.pause(1000);
  // await (await driver.$('//button[@id="keypad11pay-keypad-4"]')).click(); // 5
  // await driver.pause(1000);
  // await (await driver.$('//button[@id="keypad11pay-keypad-6"]')).click(); // 7
  // await driver.pause(1000);
  // await (await driver.$('//button[@id="keypad11pay-keypad-9"]')).click(); // 9
  // await driver.pause(1000);
  // await (await driver.$('//button[@id="keypad11pay-keypad-10"]')).click(); // 0
  // await driver.pause(1000);

  // async function clickKeypad(driver: any, xpath: string) {
  // const key = await driver.$(xpath);
  // await key.waitForDisplayed({ timeout: 5000 });
  // await key.click();
  // await driver.pause(300);
  // }
  
  // const nextStep = await driver.$('//다음단계확인용_xpath');
  // await nextStep.waitForDisplayed({ timeout: 5000 });
});