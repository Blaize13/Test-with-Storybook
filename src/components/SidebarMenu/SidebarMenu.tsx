import React, { useState } from "react";

import { CiCirclePlus } from "react-icons/ci";

import styles from "./SidebarMenu.module.scss";

export type MenuItem = {
  id: string;
  label: string;
  children?: MenuItem[];
};

export type SidebarMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
};

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  isOpen,
  onClose,
  items,
}) => {
  return (
    <>
      {isOpen && <div className={styles.backdrop} onClick={onClose} />}

      <aside
        className={`${styles.sidebar} ${isOpen ? styles.open : styles.closed}`}
      >
        <nav className={styles.menu}>
          {items.map((item) => (
            <MenuNode key={item.id} item={item} />
          ))}
        </nav>
      </aside>
    </>
  );
};

const MenuNode: React.FC<{ item: MenuItem }> = ({ item }) => {
  const [open, setOpen] = useState(false);
  const hasChildren = Boolean(item.children?.length);

  return (
    <div className={styles.item}>
      <div
        className={styles.label}
        onClick={() => hasChildren && setOpen((v) => !v)}
      >
        <span>{item.label}</span>
        {hasChildren && (
          <span>
            {open ? (
              <CiCirclePlus style={{ transform: "rotate(45deg)" }} />
            ) : (
              <CiCirclePlus />
            )}
          </span>
        )}
      </div>

      {hasChildren && open && (
        <div className={styles.children}>
          {item.children!.map((child) => (
            <MenuNode key={child.id} item={child} />
          ))}
        </div>
      )}
    </div>
  );
};
