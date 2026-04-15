import {test, expect} from '@playwright/test';

test('Pratice Test 1', async({page})=>{
    console.log('Starting Pratice Test 1');
    await page.goto('https://www.saucedemo.com/');
    console.log(await page.title());
    expect(page).toHaveTitle('Swag Labs');
    console.log('Ending Pratice Test 1');
})

test('Pratice Test 2', async({page})=>{
    console.log('Starting Pratice Test 2');
    await page.goto('https://www.saucedemo.com/');
    console.log(await page.title());
    expect(page).toHaveTitle('Swag Labs');
    console.log('Ending Pratice Test ');
})

test('Pratice Test 3', async({page})=>{
    console.log('Starting Pratice Test 3');
    await page.goto('https://www.saucedemo.com/');
    console.log(await page.title());
    expect(page).toHaveTitle('Swag Labs wrong');
    console.log('Ending Pratice Test 3');
})

test.describe('Pratice of Describe', async()=>{

    test('Pratice Test 4', async({page})=>{
       console.log('Starting Pratice Test 4');
       await page.goto('https://www.saucedemo.com/');
       console.log(await page.title());
       expect(page).toHaveTitle('Swag Labs');
      console.log('Ending Pra tice Test 4');
    })

    test('Pratice Test 5', async({page})=>{
    console.log('Starting Pratice Test 5');
    await page.goto('https://www.saucedemo.com/');
    console.log(await page.title());
    expect(page).toHaveTitle('Swag Labs');
    console.log('Ending Pratice Test 5');
   })

   test('Pratice Test 1', async({page})=>{
    console.log('Starting Pratice Test 1');
    await page.goto('https://www.saucedemo.com/');
    console.log(await page.title());
    expect(page).toHaveTitle('Swag Labs');
    console.log('Ending Pratice Test 1');
    })

})