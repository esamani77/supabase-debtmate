"use client";

import { useTranslations } from "next-intl";
import { Icons } from "@/components/ui/Icon";
import MetricCard from "./MetricCard";
import PanelCard from "./PanelCard";
import AreaChart from "./AreaChart";
import BarChart from "./BarChart";
import ActivityFeed from "./ActivityFeed";
import { OVERVIEW_DATA, GROWTH_DATA, VOLUME_DATA } from "@/features/landing/data";

export default function Dashboard() {
  const t = useTranslations("dashboard");

  return (
    <div style={{ padding: "26px 26px 48px", maxWidth: 1200, margin: "0 auto" }}>
      <div
        className="rise"
        style={{ marginBottom: 20, display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}
      >
        <div>
          <h1 className="display" style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>
            {t("overview")}
          </h1>
          <div style={{ fontSize: 14, color: "var(--muted-foreground)", marginTop: 3 }}>{t("overviewSub")}</div>
        </div>
        <span className="badge" style={{ height: 30 }}>
          <span
            className="ping-host"
            style={{ width: 7, height: 7, borderRadius: 99, background: "var(--pos)", display: "inline-block" }}
          />{" "}
          {t("liveLabel")}
        </span>
      </div>

      <div className="dm-metrics" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 18 }}>
        {OVERVIEW_DATA.map((m, i) => (
          <MetricCard key={m.key} m={m} i={i} />
        ))}
      </div>

      <div className="dm-charts" style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 18, marginBottom: 18 }}>
        <PanelCard
          title={t("registrations")}
          sub={t("registrationsSub")}
          delay={0.24}
          right={
            <span className="badge" style={{ height: 28 }}>
              <span style={{ width: 6, height: 6, borderRadius: 99, background: "var(--primary)" }} /> {t("daily")}
            </span>
          }
        >
          <AreaChart data={GROWTH_DATA} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted-foreground)" }}>{t("90dAgo")}</span>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted-foreground)" }}>{t("today")}</span>
          </div>
        </PanelCard>

        <PanelCard title={t("txVolume")} sub={t("txVolumeSub")} delay={0.3}>
          <BarChart data={VOLUME_DATA} />
        </PanelCard>
      </div>

      <PanelCard
        title={t("recentActivity")}
        sub={t("recentActivitySub")}
        delay={0.36}
        right={
          <button className="btn btn-soft" style={{ height: 32, fontSize: 13 }}>
            {t("viewAll")} <Icons.chevronRight size={15} />
          </button>
        }
      >
        <ActivityFeed />
      </PanelCard>
    </div>
  );
}
