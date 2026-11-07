/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UTextarea',
  category: 'form',
  since: '0.1.0',
  i18n: {
    'zh-CN': { title: '多行输入', description: '多行文本输入，支持字数统计、缩放方向与无效态。' },
    'en-US': {
      title: 'Textarea',
      description: 'Multi-line text input with counter, resize direction and invalid state.',
    },
  },
} as const;
