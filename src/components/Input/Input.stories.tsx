import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Input/Input",
  component: Input,
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: "Type some text",
  },
};

export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter password",
    clearable: true,
  },
};

export const Email: Story = {
  args: {
    type: "email",
    placeholder: "Email",
  },
};
