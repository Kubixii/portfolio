import { Component, input } from '@angular/core';

import { BlockConfig } from './block.types';

@Component({
  selector: 'po-block',
  imports: [],
  templateUrl: './block.component.html',
  styleUrl: './block.component.scss',
  host: {
    '[style.border-radius]': '`${this.config().cornerRadius}px`',
  },
})
export class BlockComponent {
  readonly config = input.required<BlockConfig>();
}
