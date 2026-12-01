import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('textarea：计数、自动高度、尺寸与可访问性', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const basic = page.locator('#app');
  const notes = basic.locator('#notes');
  await expect(notes).toHaveValue('首个版本，支持 Windows 与 macOS。');
  await notes.fill('新的更新说明');
  await expect(basic.locator('.u-textarea__count')).toHaveText('6 / 200');
  await expect(basic.locator('.u-textarea.is-disabled')).toHaveCount(1);
  await expect(basic.locator('.u-textarea.is-invalid')).toHaveCount(1);
  await captureStep(page, testInfo, '02-basic');

  const features = page.locator('#features');
  const sizes = features.locator('.demo-item').nth(1);
  await expect(sizes.locator('.u-textarea--sm')).toHaveCount(1);
  await expect(sizes.locator('.u-textarea--md')).toHaveCount(1);
  await expect(sizes.locator('.u-textarea--lg')).toHaveCount(1);
  await expect(features.locator('.u-textarea.is-readonly')).toHaveCount(1);
  await expect(features.locator('.u-textarea__suffix')).toHaveText('支持 Markdown');
  await captureStep(page, testInfo, '03-features');

  const autosize = page.locator('#autosize');
  const auto = autosize.locator('textarea');
  const initialHeight = Number.parseFloat(await auto.evaluate((el) => getComputedStyle(el).height));
  await auto.fill(Array.from({ length: 8 }, (_, i) => `第 ${i + 1} 行内容`).join('\n'));
  await expect
    .poll(async () => Number.parseFloat(await auto.evaluate((el) => getComputedStyle(el).height)))
    .toBeGreaterThan(initialHeight);
  await expect(autosize.locator('.u-textarea__count')).toHaveText('63');
  await expect(auto).toHaveCSS('resize', 'none');
  await captureStep(page, testInfo, '04-autosize');

  const accessibility = page.locator('#accessibility');
  const feedback = accessibility.locator('#feedback');
  await expect(feedback).toHaveAttribute('required', '');
  await expect(feedback).toHaveAttribute('minlength', '10');
  await expect(feedback).toHaveAttribute('maxlength', '200');
  await expect(feedback).toHaveAttribute('aria-labelledby', 'feedback-label');
  await expect(feedback).toHaveAttribute('aria-describedby', 'feedback-hint');
  await expect(feedback).toHaveAttribute('wrap', 'soft');
  await expect(feedback).toHaveAttribute('inputmode', 'text');
  await expect(feedback).toHaveAttribute('spellcheck', 'true');
  await expect(accessibility.locator('.u-textarea__count')).toHaveCount(0);
  await feedback.fill('short');
  expect(await feedback.evaluate((el: HTMLTextAreaElement) => el.checkValidity())).toBe(false);
  await feedback.fill('这行反馈内容已经足够长。');
  expect(await feedback.evaluate((el: HTMLTextAreaElement) => el.checkValidity())).toBe(true);
  await captureStep(page, testInfo, '05-accessibility');

  expect(errors).toEqual([]);
});
