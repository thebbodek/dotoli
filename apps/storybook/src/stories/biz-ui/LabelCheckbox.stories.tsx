import {
  Flex,
  LabelCheckbox,
  LabelCheckboxProps,
  Typography,
} from '@bbodek/biz-ui';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

const BOOLEAN_VALUES = [false, true];

const meta = {
  title: 'core/biz-ui/LabelCheckbox',
  component: LabelCheckbox,
  argTypes: {
    label: {
      control: 'text',
      type: { name: 'string', required: true },
    },
    checked: {
      control: 'boolean',
      type: { name: 'boolean', required: true },
    },
    disabled: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
  },
  args: {
    label: '안내 내용을 확인했어요',
    checked: false,
    disabled: false,
    onChange: () => {},
  },
} satisfies Meta<LabelCheckboxProps>;

export default meta;

type Story = StoryObj<LabelCheckboxProps>;

export const Default: Story = {};

export const Interactive: Story = {
  parameters: { controls: { disable: true } },
  render: ({ label }) => {
    const [checked, setChecked] = useState(false);

    return (
      <LabelCheckbox
        checked={checked}
        label={label}
        onChange={({ target }) => setChecked(target.checked)}
      />
    );
  },
};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: ({ label, onChange }) => (
    <Flex align={{ items: 'start' }} gap='32'>
      {BOOLEAN_VALUES.map((disabled) => (
        <Flex
          align={{ items: 'start' }}
          direction='column'
          gap='12'
          key={`disabled-${disabled}`}
        >
          <Typography color='gray-500' variant='label-bold'>
            disabled = {String(disabled)}
          </Typography>
          {BOOLEAN_VALUES.map((checked) => (
            <LabelCheckbox
              checked={checked}
              disabled={disabled}
              key={`checked-${checked}`}
              label={label}
              onChange={onChange}
            />
          ))}
        </Flex>
      ))}
    </Flex>
  ),
};
