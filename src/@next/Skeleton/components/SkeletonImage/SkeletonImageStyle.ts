import styled from 'styled-components';

import { borderRadiusHalf } from '../../../utilities/borderRadius';
import { Neutral } from '../../../utilities/colors';
import { SkeletonGroup } from '../../SkeletonStyle';
import { SkeletonImageCircleProps } from './SkeletonImageCircle';
import { SkeletonImageSquareProps } from './SkeletonImageSquare';

export const SkeletonImageContainer = styled.div`
  width: 100%;
`;

export const StyledSkeletonImageCircle = styled(
  SkeletonGroup
)<SkeletonImageCircleProps>`
  width: ${props => props.size};
  height: ${props => props.size};
  border-radius: ${borderRadiusHalf};

  background-color: ${Neutral.B85};
`;

export const StyledSkeletonImageSquare = styled(
  SkeletonGroup
)<SkeletonImageSquareProps>`
  width: ${props => props.width};
  height: ${props => props.height};

  background-color: ${Neutral.B85};
`;
