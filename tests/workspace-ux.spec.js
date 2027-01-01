const {test,expect}=require('@playwright/test');
const {startSuite,start}=require('./standalone-helpers');

test('desktop file controls describe native saves and Home can reopen them',async({page})=>{
  await startSuite(page);
  await page.getByRole('button',{name:'Open WriteSplat',exact:true}).click();
  const editor=page.frameLocator('#tool-writesplat');
  const title=editor.locator('#docTitle');
  const save=editor.locator('header [data-action="save-local-document"]');
  await expect(save).toContainText('Save project');
  await expect(save).toHaveAttribute('aria-description',/on this device/);
  await title.fill('Reading list');
  await title.press('Tab');
  const state=page.locator('#projectState');
  await expect(state).toContainText('Unsaved');
  await page.evaluate(()=>window.__cancel=true);
  await save.click();
  await expect(state).toContainText('cancelled');
  await page.locator('#homeButton').click();
  await page.locator('#openNow').getByRole('button',{name:/WriteSplat.*Unsaved/}).click();
  await page.evaluate(()=>{window.__cancel=false;window.__fail=true;});
  await save.click();
  await expect(state).toContainText('failed');
  await page.evaluate(()=>window.__fail=false);
  await save.click();
  await expect(state).toContainText('Saved reading-list.writesplat.json');
  const content=await page.evaluate(()=>Object.values(window.__files)[0].join(''));
  await page.reload();
  await expect(page.locator('#openNow')).toBeHidden();
  await page.locator('#projectFile').setInputFiles({name:'reading-list.writesplat.json',mimeType:'application/json',buffer:Buffer.from(content,'base64')});
  await expect(title).toHaveValue('Reading list');
  await expect(state).not.toContainText('Unsaved');
});

test('offline planner omits connection prompts and Home explains unknown files',async({page})=>{
  await startSuite(page);
  await page.locator('#projectFile').setInputFiles({name:'unknown.json',mimeType:'application/json',buffer:Buffer.from('{}')});
  await expect(page.locator('#desktopStatus')).toContainText('matching app');
  await page.getByRole('button',{name:'Open PlanSplat'}).click();
  const editor=page.frameLocator('#tool-plansplat');
  await expect(editor.locator('#quickTitle')).toBeVisible();
  await expect(editor.locator('#connectionNote')).toBeHidden();
  await expect(editor.locator('#connectGoogle')).toBeHidden();
});

test('standalone GIF editor keeps file actions and omits browser navigation',async({page})=>{
  const {frame}=await start(page,'gifsplat');
  await expect(frame.locator('header .home-link')).toBeHidden();
  await expect(frame.getByRole('button',{name:'Save project'}).first()).toBeVisible();
});
