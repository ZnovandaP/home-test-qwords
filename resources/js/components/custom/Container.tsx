import { cn } from '@/lib/utils';
import * as React from 'react';

type ContainerProps = {
  children: React.ReactNode
  className?: React.HTMLProps<HTMLElement>['className']
};

export default function Container({ children, className, ...other }: ContainerProps) {
  return (
    <section
      className={cn(
        'mx-auto max-w-full lg:pl-[59px]',

        'sm:max-w-[720px]',

        'md:max-w-[900px]',

        'lg:max-w-[1080px]',

        className,
      )}
      {...other}
    >
      {children}
    </section>
  );
}