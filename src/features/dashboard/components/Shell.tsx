"use client";

import { useState, useEffect, ReactNode } from "react";
import { useTranslations } from "next-intl";
import { signOut, useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import Logo from "@/components/ui/Logo";
import Avatar from "@/components/ui/Avatar";
import { Icons } from "@/components/ui/Icon";
import NavItem from "./NavItem";
import Topbar from "./Topbar";

function getNav(t: ReturnType<typeof useTranslations>, locale: string) {
  return [
    { key: "dashboard", href: `/${locale}/dashboard`,          label: t("overview"),  icon: "dashboard" as const },
    { key: "contacts",  href: `/${locale}/dashboard/contacts`, label: t("contacts"),  icon: "users"     as const },
    { key: "splits",    href: `/${locale}/dashboard/splits`,   label: t("splits"),    icon: "splits"    as const },
    { key: "tracker",   href: `/${locale}/dashboard/tracker`,  label: t("tracker"),   icon: "receipt"   as const },
  ];
}

function SidebarContent({
  locale,
  admin,
  onLogout,
  onNavigate,
}: {
  locale: string;
  admin: { name: string; role: string };
  onLogout: () => void;
  onNavigate: () => void;
}) {
  const t = useTranslations("dashboard");
  const pathname = usePathname();
  const router = useRouter();
  const nav = getNav(t, locale);

  function isActive(href: string, key: string) {
    if (key === "dashboard") return pathname === href;
    return pathname.startsWith(href);
  }

  function handleNav(href: string) {
    router.push(href);
    onNavigate();
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ padding: "18px 16px 14px" }}>
        <Logo size={19} />
      </div>
      <hr className="divider" style={{ margin: "0 14px" }} />
      <nav style={{ padding: "14px 12px", display: "flex", flexDirection: "column", gap: 4 }}>
        {nav.map((n) => (
          <NavItem
            key={n.key}
            item={n}
            active={isActive(n.href, n.key)}
            onClick={() => handleNav(n.href)}
          />
        ))}
      </nav>
      <hr className="divider" style={{ margin: "2px 14px 12px" }} />
      <nav style={{ padding: "0 12px", display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", fontSize: 14.5, fontWeight: 600, color: "var(--muted-foreground)", opacity: 0.6, cursor: "default" }}>
          <Icons.settings size={19} /> {t("settings")}
          <span className="badge" style={{ height: 20, fontSize: 10, marginLeft: "auto", padding: "0 8px" }}>
            {t("settingsSoon")}
          </span>
        </div>
      </nav>
      <div style={{ marginTop: "auto", padding: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11, padding: "9px 10px", borderRadius: 12, background: "var(--paper)", border: "1.5px solid var(--border)" }}>
          <Avatar name={admin.name} size={32} tone="teal" />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{admin.name}</div>
            <div className="mono" style={{ fontSize: 10.5, color: "var(--muted-foreground)" }}>{admin.role}</div>
          </div>
          <button
            onClick={onLogout}
            title="Log out"
            aria-label="Log out"
            style={{ border: "none", background: "transparent", color: "var(--muted-foreground)", width: 32, height: 32, display: "grid", placeItems: "center", borderRadius: 8, cursor: "pointer" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "var(--neg-soft)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--neg)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-foreground)"; }}
          >
            <Icons.logout size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Shell({
  children,
  locale,
}: {
  children: ReactNode;
  locale: string;
}) {
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);

  useEffect(() => { setDrawer(false); }, [pathname]);

  async function handleLogout() {
    await signOut({ redirect: false });
    router.push(`/${locale}/auth/login`);
  }

  const admin = {
    name: session?.user?.name ?? "Admin",
    role: "ADMIN",
  };

  return (
    <div
      className="dm-shell"
      style={{ height: "100vh", display: "grid", gridTemplateColumns: "248px 1fr" }}
    >
      <aside
        className="dm-sidebar"
        style={{ background: "var(--muted-2)", borderRight: "1.5px solid var(--border)", height: "100%", overflow: "hidden" }}
      >
        <SidebarContent locale={locale} admin={admin} onLogout={handleLogout} onNavigate={() => {}} />
      </aside>

      <div style={{ height: "100%", display: "flex", flexDirection: "column", minWidth: 0, overflow: "hidden" }}>
        <Topbar page={pathname} onMenu={() => setDrawer(true)} />
        <main style={{ flex: 1, overflow: "auto" }}>
          {children}
        </main>
      </div>

      {drawer && (
        <div style={{ position: "fixed", inset: 0, zIndex: 40 }}>
          <div
            onClick={() => setDrawer(false)}
            style={{ position: "absolute", inset: 0, background: "rgba(45,45,45,0.45)", animation: "fadeIn .2s ease" }}
          />
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 264, background: "var(--muted-2)", borderRight: "1.5px solid var(--border)", animation: "slideIn .22s ease" }}>
            <div style={{ position: "absolute", right: 10, top: 14, zIndex: 2 }}>
              <button
                onClick={() => setDrawer(false)}
                aria-label="Close menu"
                style={{ border: "none", background: "transparent", color: "var(--muted-foreground)", width: 32, height: 32, display: "grid", placeItems: "center", cursor: "pointer" }}
              >
                <Icons.x size={18} />
              </button>
            </div>
            <SidebarContent locale={locale} admin={admin} onLogout={handleLogout} onNavigate={() => setDrawer(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
