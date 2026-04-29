/** research-ops-core REST API — placeholder.
 *
 *  TODO: implement routes for the actions listed in
 *  docs/internet-products/01-todo.md §1.x for this plugin. */

import { Hono, requireAuth } from "@gutu-host";

export const researchOpsCoreRoutes = new Hono();
researchOpsCoreRoutes.use("*", requireAuth);

researchOpsCoreRoutes.get("/", (c) => c.json({
  plugin: "research-ops-core",
  status: "scaffold",
  resources: ["research.projects","research.hypotheses","research.protocols","research.studies","research.experiments","research.findings","research.review-packets"],
}));
