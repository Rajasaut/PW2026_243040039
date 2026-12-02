export interface MenuItem {
  id: number;
  nama: string;
  kategori: string;
  harga: number;
  tersedia: boolean;
}

let daftarMenu: MenuItem[] = [];

export function getSemuaMenu(): MenuItem[] {
  return daftarMenu;
}

export function setSemuaMenu(menu: MenuItem[]): void {
  daftarMenu = menu;
}