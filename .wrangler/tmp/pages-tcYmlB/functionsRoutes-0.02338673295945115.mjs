import { onRequest as ____path___ts_onRequest } from "C:\\Users\\Lenovo\\Downloads\\devsolvev2-agent-pages-manage-crawl-budget-dd8b\\devsolvev2\\functions\\[[path]].ts"
import { onRequest as ___middleware_ts_onRequest } from "C:\\Users\\Lenovo\\Downloads\\devsolvev2-agent-pages-manage-crawl-budget-dd8b\\devsolvev2\\functions\\_middleware.ts"

export const routes = [
    {
      routePath: "/:path*",
      mountPath: "/",
      method: "",
      middlewares: [],
      modules: [____path___ts_onRequest],
    },
  {
      routePath: "/",
      mountPath: "/",
      method: "",
      middlewares: [___middleware_ts_onRequest],
      modules: [],
    },
  ]