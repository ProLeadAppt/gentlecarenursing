# Stale Next.js assets after deploys

## Cause

Each Next.js production build writes hashed files under `/_next/static`. A visitor who already has a page open keeps requesting the hashes from that earlier HTML. After a new production deploy goes live, those old hashed files can 404 if Netlify only serves the current deploy. Client-side navigation, form posts, and other in-session requests can fail the same way when server output no longer matches the loaded client.

This is version skew: the browser is still on deploy A while the CDN is serving deploy B.

## Fix

Netlify Next.js skew protection is enabled in `netlify.toml`:

```toml
[build.environment]
  NETLIFY_NEXT_SKEW_PROTECTION = "true"
```

The OpenNext adapter (`@netlify/plugin-nextjs`) reads that build environment variable. When it is `true`, the adapter sets `NEXT_DEPLOYMENT_ID` for the Next.js build and writes skew protection config so the CDN can keep serving the matching earlier deploy.

This site uses Next.js 16.2.12, which is newer than 14.1.4, so the extra `experimental.useDeploymentId` flags are not required. Skew protection shipped in `@netlify/plugin-nextjs` 5.14.0. The lockfile pins 5.15.11.

Skew protection takes effect on the next production deploy after this change. Deploy Previews and branch deploys do not apply production skew routing.

Client `fetch` calls are not tagged automatically. Those requests still hit the current production deploy unless they send `x-deployment-id`.

## How to verify

1. Confirm the production build log contains: `Setting up Next.js Skew Protection due to NETLIFY_NEXT_SKEW_PROTECTION=true environment variable.`
2. Open a production HTML response and look for the deployment id on asset URLs, typically `?dpl=` on `/_next/static` scripts and stylesheets. Next.js may also send `X-Deployment-Id` on later in-session requests. The adapter config also accepts the `__vdpl` cookie and a `dpl` query parameter.
3. After a later production deploy, keep an old tab open and navigate. Old hashed `/_next/static` files from the previous deploy should still load instead of 404ing, until a full page reload picks up the new deploy.
4. A hard navigation (full page load) should serve the current production deploy.

Official references:

- https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/
- https://docs.netlify.com/deploy/deploy-overview/
- https://github.com/opennextjs/opennextjs-netlify/blob/main/CHANGELOG.md
