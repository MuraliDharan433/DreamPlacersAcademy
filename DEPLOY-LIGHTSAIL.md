# Deploying to AWS Lightsail (container service)

The site ships as one Docker image (see `Dockerfile`). It runs Next.js's
standalone server on port **3000** as a non-root user. No environment variables
or secrets are required.

## Prerequisites

- Docker Desktop
- AWS CLI v2, configured with `aws configure`
- The Lightsail Control plugin (`lightsailctl`), needed by `push-container-image`:
  https://docs.aws.amazon.com/en_us/lightsail/latest/userguide/amazon-lightsail-install-software.html

The examples below use region `ap-south-1` (Mumbai) and service name `dpa-web`;
change both to suit.

## 1. Build the image

Lightsail runs x86_64, so always build for `linux/amd64` (this matters on
Apple Silicon / ARM machines).

```bash
docker build --platform linux/amd64 -t dpa-web:latest .
```

Optional local check — then open http://localhost:3000:

```bash
docker run --rm -p 3000:3000 dpa-web:latest
```

## 2. Create the container service (first time only)

`micro` (1 GB RAM) is recommended; `nano` (512 MB) also works for this static
site but leaves little headroom for the image optimizer.

```bash
aws lightsail create-container-service --service-name dpa-web --power micro --scale 1 --region ap-south-1
```

Wait until its state is `READY`:

```bash
aws lightsail get-container-services --service-name dpa-web --region ap-south-1 --query "containerServices[0].state"
```

## 3. Push the image

```bash
aws lightsail push-container-image --service-name dpa-web --label web --image dpa-web:latest --region ap-south-1
```

The output ends with the stored image name, e.g. `:dpa-web.web.1`. Use that
exact value in the next step (the number increments on every push).

## 4. Deploy

Create `containers.json` (replace the image with the one from step 3):

```json
{
  "web": {
    "image": ":dpa-web.web.1",
    "ports": { "3000": "HTTP" },
    "environment": { "NODE_ENV": "production" }
  }
}
```

Create `public-endpoint.json`:

```json
{
  "containerName": "web",
  "containerPort": 3000,
  "healthCheck": {
    "path": "/",
    "intervalSeconds": 30,
    "timeoutSeconds": 5,
    "healthyThreshold": 2,
    "unhealthyThreshold": 3,
    "successCodes": "200-399"
  }
}
```

```bash
aws lightsail create-container-service-deployment --service-name dpa-web --containers file://containers.json --public-endpoint file://public-endpoint.json --region ap-south-1
```

When the deployment is `ACTIVE`, the public URL (`https://dpa-web.xxxx.ap-south-1.cs.amazonlightsail.com`)
is shown by:

```bash
aws lightsail get-container-services --service-name dpa-web --region ap-south-1 --query "containerServices[0].url"
```

## Updating the site

Repeat steps 1, 3 and 4: rebuild, push (note the new `:dpa-web.web.N`), update
`image` in `containers.json`, and create a new deployment. Lightsail switches
traffic only after the new container passes its health check.

## Custom domain (dreamplacersacademy.com)

1. Lightsail console → Containers → `dpa-web` → **Custom domains** → create a
   certificate for `dreamplacersacademy.com` and `www.dreamplacersacademy.com`.
2. Add the CNAME validation records it shows at your DNS provider and wait for
   the certificate to be **Valid**.
3. Attach the certificate to the service, then point the domain's DNS at the
   service URL (CNAME for `www`; for the apex domain use a Lightsail DNS zone
   ALIAS record, or your provider's ALIAS/ANAME).

## Troubleshooting

- **`exec format error` in logs** — the image was built for ARM; rebuild with
  `--platform linux/amd64`.
- **Deployment fails health check** — check logs with
  `aws lightsail get-container-log --service-name dpa-web --container-name web --region ap-south-1`.
- **`push-container-image` says plugin missing** — install `lightsailctl` (see
  prerequisites).
