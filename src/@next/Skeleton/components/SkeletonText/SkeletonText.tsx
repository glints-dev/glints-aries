import React from 'react';

import { Variant as TypographyVariant } from '../../../Typography';
import { SkeletonTextContainer, StyledSkeletonText } from './SkeletonTextStyle';

type Row = {
  width?: string;
  variant?: TypographyVariant;
};
export interface SkeletonTextProps {
  className?: string;
  rows?: number | Row[];
}

export const SkeletonText = ({ className, rows = 4 }: SkeletonTextProps) => {
  const lines = typeof rows === 'number' ? Array<Row>(rows).fill({}) : rows;

  return (
    <SkeletonTextContainer as="ul" className={className}>
      {lines.map((row, index) => (
        <StyledSkeletonText
          key={`skeleton-text-${index}`}
          width={row?.width || '100%'}
          variant={row?.variant || 'body1'}
        />
      ))}
    </SkeletonTextContainer>
  );
};
