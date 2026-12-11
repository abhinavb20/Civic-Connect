<<<<<<< HEAD
import React from "react";
import AdminRoutes from "../../../Routes/AdminRoutes";
import AppShell from "../../../ui/AppShell";

const AdminHome = () => (
  <AppShell role="admin">
    <AdminRoutes />
  </AppShell>
);

export default AdminHome;
=======
import React from 'react';
import AdminRoutes from '../../../Routes/AdminRoutes';
import Sidebar from '../../Components/Sidebar/Sidebar';
import Navbar from '../../Components/Navbar/Navbar';
import style from './AdminHome.module.css';

const AdminHome = () => {
  return (
    <div className={style.layout}>
      <aside className={style.sidebarArea}>
        <Sidebar />
      </aside>

      <main className={style.mainArea}>
        <header className={style.navbarArea}>
          <Navbar />
        </header>

        <section className={style.contentArea}>
          <AdminRoutes />
        </section>
      </main>
    </div>
  );
};

export default AdminHome;
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
