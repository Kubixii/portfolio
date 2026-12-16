import { AboutMeComponent } from '../about-me/about-me.component';
import { BlockComponent } from '../../core/components/block/block.component';
import { Component } from '@angular/core';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { ProjectsComponent } from '../projects/projects.component';
import { StackComponent } from '../stack/stack.component';

@Component({
  selector: 'po-portfolio',
  imports: [
    HeaderComponent,
    AboutMeComponent,
    BlockComponent,
    StackComponent,
    ProjectsComponent,
    FooterComponent,
  ],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss',
})
export class PortfolioComponent {}
