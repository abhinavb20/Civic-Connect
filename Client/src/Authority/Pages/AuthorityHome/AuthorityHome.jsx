<<<<<<< HEAD
import React from "react";
import AuthorityRoutes from "../../../Routes/AuthorityRoutes";
import AppShell from "../../../ui/AppShell";

export default function AuthorityHome() {
  return (
    <AppShell role="authority">
      <AuthorityRoutes />
    </AppShell>
  );
}
=======
import React from 'react';
import AuthorityRoutes from '../../../Routes/AuthorityRoutes';
import Sidebar from '../../Components/Sidebar/Sidebar';
import Navbar from '../../Components/Navbar/Navbar';
import style from './AuthorityHome.module.css';

export default function AuthorityHome() {
  return (
    <div className={style.layout}>
      {/* Sidebar - Left Section */}
      <aside className={style.sidebarArea}>
        <Sidebar />
      </aside>

      {/* Main Container - Right Section */}
      <main className={style.mainArea}>
        {/* Top Navigation */}
        <header className={style.navbarArea}>
          <Navbar />
        </header>

        {/* Dashboard Content Panel */}
        <section className={style.contentArea}>
          <div className={style.scrollWrapper}>
             <AuthorityRoutes />
          </div>
        </section>
      </main>
    </div>
  );
}
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
