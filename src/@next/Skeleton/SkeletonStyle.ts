import styled, { keyframes } from 'styled-components';

import { Neutral } from '../utilities/colors';

const sweep = keyframes`
  from { transform: translateX(-75%); }
  to { transform: translateX(75%); }
`;

export const SkeletonGroup = styled.div`
  background-color: ${Neutral.B100};

  @media (prefers-reduced-motion: no-preference) {
    position: relative;
    isolation: isolate;
    overflow: clip;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background: linear-gradient(
        90deg,
        transparent 25%,
        ${Neutral.B95} 50%,
        transparent 75%
      );
      mix-blend-mode: lighten;
      animation: ${sweep} 1.5s linear infinite;
    }
  }

  & &::after {
    content: none;
    animation: none;
  }
`;
