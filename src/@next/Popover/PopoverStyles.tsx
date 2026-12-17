import React, { createContext, useContext } from 'react';
import { StyledPopover } from './PopoverStyle';

const HasPopoverStyles = createContext(false);

export function PopoverStyles() {
  return useContext(HasPopoverStyles) ? null : <StyledPopover />;
}

export function PopoverStyleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PopoverStyles />
      <HasPopoverStyles.Provider value={true}>
        {children}
      </HasPopoverStyles.Provider>
    </>
  );
}
