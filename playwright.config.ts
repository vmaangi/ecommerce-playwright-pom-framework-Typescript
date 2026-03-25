// @ts-check
import { defineConfig,} from '@playwright/test';
import { trace } from 'node:console';
import { channel } from 'node:diagnostics_channel';
//import { config } from 'node:process';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig ({
  testDir: './tests',
  retries: 1,
  timeout: 31000,
  expect :
  {
    timeout:1000,
  },
  reporter: 'html',
  projects:
  [
        {
          name:'chrome',
          use: {
          browserName: 'chromium',
         headless: false,
         video: 'retain-on-failure',//video will be recorded only when the test case fails. Other options are - on, off, on-first-retry
        trace: 'retain-on-failure',//trace will be recorded only when the test case fails. Other options are - on, off, on-first-retry
    

   
  }

    },

    {
      name:'firefox',
       use: {
      browserName: 'firefox',
    headless: false,
    video: 'retain-on-failure',//video will be recorded only when the test case fails. Other options are - on, off, on-first-retry
    trace: 'retain-on-failure',//trace will be recorded only when the test case fails. Other options are - on, off, on-first-retry
    

   
  }

    },
    {
      name:'edge',
       use: {
    browserName: 'chromium',
    channel: 'msedge',
    headless: false,
    video: 'retain-on-failure',//video will be recorded only when the test case fails. Other options are - on, off, on-first-retry
    trace: 'retain-on-failure',//trace will be recorded only when the test case fails. Other options are - on, off, on-first-retry
    

   
  }

    },

    {
      name:'safari',
       use: {
    browserName: 'webkit',
    headless: false,
    video: 'retain-on-failure',//video will be recorded only when the test case fails. Other options are - on, off, on-first-retry
    trace: 'retain-on-failure',//trace will be recorded only when the test case fails. Other options are - on, off, on-first-retry
    

   
  }

    },
  ]
  
  

  
});

