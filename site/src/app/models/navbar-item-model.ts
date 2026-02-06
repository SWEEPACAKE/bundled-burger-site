import { toggleActiveMenus } from '../../main';
export class NavbarItem {

    constructor(public id: number, public lien: string, public libelle: string) {

    }

    toggleMenus() {
        toggleActiveMenus(this.id);
    }
}