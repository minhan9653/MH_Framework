import type { ComponentType } from 'react';
import { SampleGridShell } from './grid-panel-sample';
import { SamplePage } from './page-sample';

export type PlaygroundSample = {
  id: string;
  label: string;
  description: string;
  component: ComponentType;
};

export const PLAYGROUND_SAMPLES: PlaygroundSample[] = [
  {
    id: 'grid-panel',
    label: 'Grid + Panel',
    description: 'Sidebar, TabBar, controls, DataGrid, and api-core interactions in one sample.',
    component: SampleGridShell,
  },
  {
    id: 'layout-api',
    label: 'Layout + API',
    description: 'DashboardLayout and typed api-core executor usage pattern.',
    component: SamplePage,
  },
];
