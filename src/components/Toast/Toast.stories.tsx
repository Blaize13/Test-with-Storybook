import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from "./Toast";
import type { ToastProps } from "./Toast";
import React, { useState } from "react";

const meta: Meta<typeof Toast> = {
  title: "Feedback/Toast",
  component: Toast,
};

export default meta;

type Story = StoryObj<typeof Toast>;

export const Default: Story = {
  render: (args: ToastProps) => {
    const ToastWrapper: React.FC = () => {
      const [visible, setVisible] = useState(true);

      return (
        <div>
          {visible && <Toast {...args} onClose={() => setVisible(false)} />}
        </div>
      );
    };

    return <ToastWrapper />;
  },
  args: {
    message: "Info message",
    type: "info",
    duration: 5000,
    closable: true,
  },
};

export const Success: Story = {
  render: (args: ToastProps) => {
    const ToastWrapper: React.FC = () => {
      const [visible, setVisible] = useState(true);

      return (
        <div>
          {visible && <Toast {...args} onClose={() => setVisible(false)} />}
        </div>
      );
    };

    return <ToastWrapper />;
  },
  args: {
    message: "Success",
    type: "success",
    duration: 5000,
    closable: true,
  },
};

export const Error: Story = {
  render: (args: ToastProps) => {
    const ToastWrapper: React.FC = () => {
      const [visible, setVisible] = useState(true);

      return (
        <div>
          {visible && <Toast {...args} onClose={() => setVisible(false)} />}
        </div>
      );
    };

    return <ToastWrapper />;
  },
  args: {
    message: "Error",
    type: "error",
    duration: 5000,
    closable: true,
  },
};
