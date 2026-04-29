/** Host-plugin contribution for research-ops-core.
 *
 *  Studies, hypotheses, protocols, experiments, findings, review packets.
 *
 *  STATUS: scaffold-only. Resources declared; actions/events/jobs/
 *  workflows TODO. Reference implementation lives in
 *  gutu-plugin-entitlements-core. */

import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { researchOpsCoreRoutes } from "./routes/research-ops-core";

export const hostPlugin: HostPlugin = {
  id: "research-ops-core",
  version: "1.0.0",
  manifest: {
    label: "Research Operations",
    description: "Studies, hypotheses, protocols, experiments, findings, review packets.",
    icon: "FlaskConical",
    vendor: "gutu",
    permissions: ["db.read", "db.write", "audit.write"],
  },
  dependsOn: ["auth-core","workflow-core"],
  resources: [
      "research.projects",
      "research.hypotheses",
      "research.protocols",
      "research.studies",
      "research.experiments",
      "research.findings",
      "research.review-packets"
  ],
  migrate,
  routes: [
    { mountPath: "/research-ops", router: researchOpsCoreRoutes },
  ],
  health: async () => ({ ok: true }),
};

export * from "./lib";
