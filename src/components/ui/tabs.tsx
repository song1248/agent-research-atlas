// Local adaptation of the shadcn/ui Radix Tabs composition.
// https://ui.shadcn.com/docs/components/radix/tabs
import type { ComponentProps } from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';

export const Tabs = TabsPrimitive.Root;
export const TabsContent = TabsPrimitive.Content;

export function TabsList(props: ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List className="demo-tabs" {...props} />;
}

export function TabsTrigger(props: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return <TabsPrimitive.Trigger className="demo-tab" {...props} />;
}
