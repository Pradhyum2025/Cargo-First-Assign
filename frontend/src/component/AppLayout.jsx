import React from 'react';
import { Outlet } from 'react-router-dom';
import { SidebarProvider, SidebarInset } from '../components/ui/sidebar';
import AppSidebar from './Sidebar';

function AppLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-gray-50">
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}

export default AppLayout;

