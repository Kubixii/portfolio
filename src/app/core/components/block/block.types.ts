const CornerRadius = [6, 8, 10, 12] as const;

type CornerRadiusType = (typeof CornerRadius)[number];

export interface BlockConfig {
  cornerRadius: CornerRadiusType;
  isSquare?: boolean;
  fillHeight?: boolean;
}
