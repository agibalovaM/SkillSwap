import type { Meta, StoryObj } from '@storybook/react-vite';
import { RegisterStepOne } from './RegisterStepOne';

const meta = {
  title: 'widgets/RegisterStepOne',
  component: RegisterStepOne,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof RegisterStepOne>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithEmailError: Story = {
  args: {
    defaultEmail: 'petrov@mail.ru',
    emailError: 'Email уже используется',
  },
};

export const Disabled: Story = {
  args: {
    isSubmitDisabled: true,
  },
};
