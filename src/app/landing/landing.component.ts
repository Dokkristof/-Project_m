import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface CreatorCard {
  name: string;
  role: string;
  category: string;
  city: string;
  followers: string;
  initials: string;
}

interface StepItem {
  num: string;
  title: string;
  desc: string;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css',
})
export class LandingComponent {
  activeTab = signal<'brand' | 'creator'>('brand');

  creatorTypes = [
    'UGC tartalomgyártók',
    'Influenszerek',
    'Modellek',
    'Fotósok',
    'Videóvágók',
    'Operatőrök',
  ];

  stats = [
    { value: '1 200+', label: 'regisztrált alkotó' },
    { value: '240+', label: 'cég és márka' },
    { value: '3 100+', label: 'jelentkezés kampányokra' },
    { value: '680+', label: 'elindult együttműködés' },
  ];

  featuredCreators: CreatorCard[] = [
    { name: 'Horváth Nia', role: 'UGC tartalomgyártó', category: 'Lifestyle · Beauty', city: 'Budapest', followers: '24,8E', initials: 'HN' },
    { name: 'Kovács Bence', role: 'Videóvágó · Operatőr', category: 'Tech · Autó', city: 'Budapest', followers: '41,2E', initials: 'KB' },
    { name: 'Szabó Dániel', role: 'Fotós · Kreatív', category: 'Gasztro · Utazás', city: 'Debrecen', followers: '18,5E', initials: 'SZD' },
    { name: 'Tóth Veronika', role: 'Influenszer', category: 'Sport · Divat', city: 'Győr', followers: '63,9E', initials: 'TV' },
  ];

  brandSteps: StepItem[] = [
    { num: '01', title: 'Regisztrálj ingyen', desc: 'Hozd létre a céges profilodat pár perc alatt, rejtett költségek nélkül.' },
    { num: '02', title: 'Adj fel hirdetést', desc: 'Add meg a kampány célját, a határidőt és a keresett alkotói típust.' },
    { num: '03', title: 'Válogass vagy hívj meg', desc: 'Szűrd a jelentkezőket kategória és város szerint, vagy küldj közvetlen meghívást.' },
    { num: '04', title: 'Egyeztetés egy helyen', desc: 'Rögzítsétek a feltételeket és egyeztessetek a beépített üzenőfalon.' },
    { num: '05', title: 'Kész tartalom átvétele', desc: 'Hagyd jóvá az elkészült videót vagy fotót, és indítsd el a hirdetést.' },
  ];

  creatorSteps: StepItem[] = [
    { num: '01', title: 'Készíts portfóliót', desc: 'Töltsd ki az adatlapodat, linkeld a közösségi csatornáidat és referenciáidat.' },
    { num: '02', title: 'Böngéssz a hirdetések között', desc: 'Találd meg a stílusodhoz illő fizetett vagy barter együttműködéseket.' },
    { num: '03', title: 'Jelentkezz vagy fogadj meghívást', desc: 'Pályázz egy kattintással, vagy fogadd a márkák közvetlen felkéréseit.' },
    { num: '04', title: 'Készítsd el az anyagot', desc: 'Forgass a brief alapján, és tartsd a kapcsolatot a hirdetővel a platformon.' },
    { num: '05', title: 'Építsd a hírneved', desc: 'Gyűjts valós értékeléseket a lezárt projektek után, és szerezz új megbízásokat.' },
  ];

  categories = [
    'Szépségápolás',
    'Divat & Ruházat',
    'Étel & Ital',
    'Tech & Kütyük',
    'Utazás & Vendéglátás',
    'Sport & Fitness',
    'Otthon & Lakberendezés',
    'Baba-Mama',
  ];

  setTab(tab: 'brand' | 'creator') {
    this.activeTab.set(tab);
  }
}