import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  projectDocumentationSidebar: [
    'overview',
    '01-assembling-hardware',
    '02-network-design',
    '03-jumpbox-setup',
    '04-proxmox-installation',
    '05-terraform-implementation',
    '06-ansible-part1',
    '07-ingress-control',
    '08-application-deployment',
    '09-conclusion',
  ],
};

export default sidebars;
