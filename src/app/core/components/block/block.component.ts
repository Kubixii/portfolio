import { Component, input } from '@angular/core';

import { BlockConfig } from './block.types';

@Component({
  selector: 'po-block',
  imports: [],
  templateUrl: './block.component.html',
  styleUrl: './block.component.scss',
  host: {
    '[style.border-radius]': '`${this.config().cornerRadius}px`',
    '[style.aspect-ratio]': 'this.config()?.isSquare ? "1 / 1" : null',
  },
})
export class BlockComponent {
  readonly config = input.required<BlockConfig>();
}
