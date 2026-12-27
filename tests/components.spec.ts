import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ByteUI, { ByteButton, ByteCheckbox, LayoutCollapse } from '../src'

describe('ByteButton', () => {
  it('renders slot content and emits click once', async () => {
    const wrapper = mount(ByteButton, {
      props: { type: 'danger', size: 'small', border: true },
      slots: { default: '提交' },
    })

    expect(wrapper.text()).toBe('提交')
    expect(wrapper.find('button').classes()).toContain('text-danger-clickable')
    expect(wrapper.find('button').classes()).toContain('border-rose-400')

    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
})

describe('ByteUI plugin', () => {
  it('registers all components globally', async () => {
    const wrapper = mount(
      {
        template: '<ByteButton>OK</ByteButton><ByteCheckbox :options="options" />',
        data() {
          return { options: [{ key: 'a', label: 'A' }] }
        },
      },
      { global: { plugins: [ByteUI] } },
    )

    expect(wrapper.find('button').text()).toBe('OK')
    await wrapper.find('.h-9').trigger('click')
    expect(wrapper.text()).toContain('A')
  })
})

describe('LayoutCollapse', () => {
  it('renders slot content when show is true', () => {
    const wrapper = mount(LayoutCollapse, {
      props: { show: true },
      slots: { default: '<div class="content">内容</div>' },
    })

    expect(wrapper.find('.content').exists()).toBe(true)
  })
})
