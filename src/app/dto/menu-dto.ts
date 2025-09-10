export type MenuDto = {
  id: number;
  label: string;
  orden: number;
  visible: boolean;
  base: boolean;
  icon?: string;
  path?: string;
  show?: boolean;
  items: MenuDto[];
}
