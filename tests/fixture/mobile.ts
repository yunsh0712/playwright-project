import { test as base } from '@playwright/test';
import { remote } from 'webdriverio';
import type { TestInfo } from '@playwright/test';
import type { Browser } from 'webdriverio';

type MyFixtures = {
  driver: Browser;
};

export const test = base.extend<MyFixtures>({
  driver: async (
    {},
    use: (driver: Browser) => Promise<void>,
    testInfo: TestInfo
  ) => {
    let capabilities: WebdriverIO.Capabilities | undefined;
    let port: number = 0;

    if (testInfo.project.name === 'ios') {
      port = 4723;
      capabilities = {
        platformName: 'iOS',
        'appium:platformVersion': '18.0',
        'appium:deviceName': 'iPhone 16 Pro',
        'appium:automationName': 'XCUITest',
        'appium:noReset': true,
        // 'appium:udid': '0008140-000C309E22180801C', //16pro,
        'appium:udid': '00008140-000C39E22180801C', //16pro,
        // 'appium:udid': '00008030-0009316A2EDA802E', 11pro?
        // "appium:bundleId": "com.sktelecom.miniTworld.ad.stg",
        'appium:wdaLaunchTimeout': 120000,
        'appium:includeSafariInWebviews': true,
        browserName: 'chrome',
        'goog:chromeOptions': {
          args: [
            '--disable-popup-blocking'
          ]
        }
      };
      
    } else if (testInfo.project.name === 'android') {
      port = 4724;
      capabilities = {
        platformName: 'Android',
        'appium:platformVersion': '12',
        'appium:deviceName': '25 Ultra',
        'appium:automationName': 'UiAutomator2',
        'appium:noReset': true,
        'appium:autoWebviewTimeout': 5000,
        'appium:udid': 'R3CXA0C2P3W',
        // 'appium:udid': 'R3CX60JDSMP', //안드24fe
        // 'appium:appPackage': 'Com.sktelecom.minit.ad.stg',
        // 'appium:appActivity': '.MainActivity',
        

      };
    }

    if (!capabilities) {
      throw new Error(
        `No Appium capabilities for project: ${testInfo.project.name}`
      );
    }

    const driver = await remote({
      hostname: '127.0.0.1',
      port,
      path: '/',
      capabilities,
    });

    await use(driver);
    await driver.deleteSession();

  },
});