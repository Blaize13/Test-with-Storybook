import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { SidebarMenu } from "./SidebarMenu";
import type { MenuItem } from "./SidebarMenu";

import styles from "./SidebarMenu.module.scss";

const meta: Meta<typeof SidebarMenu> = {
  title: "Navigation/SidebarMenu",
  component: SidebarMenu,
};

export default meta;

type Story = StoryObj<typeof SidebarMenu>;

const oneLevel: MenuItem[] = [
  { id: "1", label: "Dashboard" },
  { id: "2", label: "Profile" },
  { id: "3", label: "Log Out" },
];

const twoLevels: MenuItem[] = [
  {
    id: "1",
    label: "Dashboard",
    children: [
      { id: "1-1", label: "Home" },
      { id: "1-2", label: "Information" },
    ],
  },
  {
    id: "2",
    label: "Profile",
    children: [
      {
        id: "2-1",
        label: "Account",
        children: [
          { id: "2-1-1", label: "Settings" },
          { id: "2-1-2", label: "Log Out" },
        ],
      },
    ],
  },
];

const Wrapper = ({ items }: { items: MenuItem[] }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className={styles.openSidebarButton}
        onClick={() => setOpen(true)}
      >
        Open sidebar
      </button>
      <SidebarMenu isOpen={open} onClose={() => setOpen(false)} items={items} />
    </>
  );
};

export const OneLevel: Story = {
  render: () => <Wrapper items={oneLevel} />,
};

export const TwoLevels: Story = {
  render: () => <Wrapper items={twoLevels} />,
};
