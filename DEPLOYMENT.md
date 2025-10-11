# Deployment Guide

This guide covers deploying your TanStack Start application to Cloudflare Workers.

## Prerequisites

1. [Cloudflare account](https://dash.cloudflare.com/sign-up)
2. [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) installed globally:
   ```bash
   npm install -g wrangler
   ```
3. Domain configured in Cloudflare (optional, for custom domains)

## Quick Deploy

### 1. Build Your Application

```bash
npm run build
```

This creates:
- `.output/public` - Static assets
- `.output/server/index.mjs` - Worker entry point

### 2. Authenticate with Wrangler

```bash
wrangler login
```

This opens a browser for OAuth authentication.

### 3. Deploy

```bash
wrangler deploy .output/server/index.mjs \
  --site .output/public \
  --name your-app-name \
  --compatibility-date 2025-01-17
```

Your app will be deployed to `your-app-name.workers.dev`

## Custom Domain

To deploy to a custom domain:

```bash
wrangler deploy .output/server/index.mjs \
  --site .output/public \
  --name your-app-name \
  --compatibility-date 2025-01-17 \
  --route "yourdomain.com/*"
```

### DNS Configuration

#### Option 1: Via Cloudflare Dashboard

1. Go to Cloudflare DNS settings for your domain
2. Add an A record pointing to `192.0.2.1` (proxied/orange cloud enabled)
3. The Worker route will handle all requests

#### Option 2: Via Cloudflare API (curl)

This method allows you to automate DNS configuration using curl commands.

##### Step 1: Get Your Credentials

You'll need:
- **Email**: Your Cloudflare account email
- **Global API Key**: From [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
- **Zone ID**: Your domain's zone identifier

##### Step 2: Find Your Zone ID

```bash
# List all zones and find your domain
curl -X GET "https://api.cloudflare.com/client/v4/zones?name=yourdomain.com" \
  -H "X-Auth-Email: your-email@example.com" \
  -H "X-Auth-Key: your-global-api-key" \
  -H "Content-Type: application/json"
```

The response will include your zone ID:
```json
{
  "result": [
    {
      "id": "your-zone-id-here",
      "name": "yourdomain.com",
      ...
    }
  ]
}
```

Save the `id` value - this is your `ZONE_ID`.

##### Step 3: List Existing DNS Records (Optional)

Check what DNS records already exist:

```bash
# List all DNS records
curl -X GET "https://api.cloudflare.com/client/v4/zones/ZONE_ID/dns_records" \
  -H "X-Auth-Email: your-email@example.com" \
  -H "X-Auth-Key: your-global-api-key" \
  -H "Content-Type: application/json"

# List only A records for your domain
curl -X GET "https://api.cloudflare.com/client/v4/zones/ZONE_ID/dns_records?type=A&name=yourdomain.com" \
  -H "X-Auth-Email: your-email@example.com" \
  -H "X-Auth-Key: your-global-api-key" \
  -H "Content-Type: application/json"
```

##### Step 4: Create DNS A Record

Create an A record pointing to the Cloudflare Workers placeholder IP:

```bash
curl -X POST "https://api.cloudflare.com/client/v4/zones/ZONE_ID/dns_records" \
  -H "X-Auth-Email: your-email@example.com" \
  -H "X-Auth-Key: your-global-api-key" \
  -H "Content-Type: application/json" \
  --data '{
    "type": "A",
    "name": "yourdomain.com",
    "content": "192.0.2.1",
    "ttl": 1,
    "proxied": true,
    "comment": "Cloudflare Workers placeholder IP"
  }'
```

**Important Parameters:**
- `type`: Must be "A" for IPv4 address
- `name`: Your domain name (or subdomain)
- `content`: Must be `192.0.2.1` (Cloudflare Workers placeholder)
- `ttl`: Set to `1` for automatic TTL (required when proxied is true)
- `proxied`: Must be `true` (orange cloud) for Workers to function
- `comment`: Optional description for your reference

##### Step 5: Create WWW CNAME Record (Optional)

If you want www.yourdomain.com to work:

```bash
curl -X POST "https://api.cloudflare.com/client/v4/zones/ZONE_ID/dns_records" \
  -H "X-Auth-Email: your-email@example.com" \
  -H "X-Auth-Key: your-global-api-key" \
  -H "Content-Type: application/json" \
  --data '{
    "type": "CNAME",
    "name": "www",
    "content": "yourdomain.com",
    "ttl": 1,
    "proxied": true,
    "comment": "WWW subdomain pointing to apex"
  }'
```

##### Step 6: Update Existing DNS Record

If you need to modify an existing record:

```bash
# First, get the record ID from the list command above
# Then update it:
curl -X PATCH "https://api.cloudflare.com/client/v4/zones/ZONE_ID/dns_records/RECORD_ID" \
  -H "X-Auth-Email: your-email@example.com" \
  -H "X-Auth-Key: your-global-api-key" \
  -H "Content-Type: application/json" \
  --data '{
    "content": "192.0.2.1",
    "proxied": true
  }'
```

##### Step 7: Delete DNS Record

To remove a DNS record:

```bash
curl -X DELETE "https://api.cloudflare.com/client/v4/zones/ZONE_ID/dns_records/RECORD_ID" \
  -H "X-Auth-Email: your-email@example.com" \
  -H "X-Auth-Key: your-global-api-key" \
  -H "Content-Type: application/json"
```

##### Step 8: Verify DNS Configuration

Check your DNS records are configured correctly:

```bash
# Pretty print with jq (if installed)
curl -s -X GET "https://api.cloudflare.com/client/v4/zones/ZONE_ID/dns_records" \
  -H "X-Auth-Email: your-email@example.com" \
  -H "X-Auth-Key: your-global-api-key" \
  -H "Content-Type: application/json" | \
  jq -r '.result[] | "\(.type) \(.name) -> \(.content) (proxied: \(.proxied))"'

# Test the site is responding
curl -I https://yourdomain.com
```

You should see:
- DNS records showing `proxied: true`
- HTTP 200 response from your domain
- `server: cloudflare` in response headers

##### Complete Example Workflow

Here's a complete example for domain `example.com`:

```bash
# 1. Set your credentials as environment variables
export CF_EMAIL="your-email@example.com"
export CF_API_KEY="your-global-api-key"
export DOMAIN="example.com"

# 2. Get Zone ID
ZONE_ID=$(curl -s -X GET "https://api.cloudflare.com/client/v4/zones?name=$DOMAIN" \
  -H "X-Auth-Email: $CF_EMAIL" \
  -H "X-Auth-Key: $CF_API_KEY" \
  -H "Content-Type: application/json" | \
  jq -r '.result[0].id')

echo "Zone ID: $ZONE_ID"

# 3. Create A record
curl -X POST "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/dns_records" \
  -H "X-Auth-Email: $CF_EMAIL" \
  -H "X-Auth-Key: $CF_API_KEY" \
  -H "Content-Type: application/json" \
  --data "{
    \"type\": \"A\",
    \"name\": \"$DOMAIN\",
    \"content\": \"192.0.2.1\",
    \"ttl\": 1,
    \"proxied\": true,
    \"comment\": \"Cloudflare Workers deployment\"
  }"

# 4. Create WWW CNAME
curl -X POST "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/dns_records" \
  -H "X-Auth-Email: $CF_EMAIL" \
  -H "X-Auth-Key: $CF_API_KEY" \
  -H "Content-Type: application/json" \
  --data "{
    \"type\": \"CNAME\",
    \"name\": \"www\",
    \"content\": \"$DOMAIN\",
    \"ttl\": 1,
    \"proxied\": true
  }"

# 5. Verify configuration
curl -s -X GET "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/dns_records" \
  -H "X-Auth-Email: $CF_EMAIL" \
  -H "X-Auth-Key: $CF_API_KEY" | \
  jq -r '.result[] | "\(.type) \(.name) -> \(.content) (proxied: \(.proxied))"'
```

##### Troubleshooting DNS

**Error: "Invalid format for X-Auth-Key header"**
- Ensure your API key is complete (37 characters)
- Don't include quotes in the header value
- Verify the key is the Global API Key, not an API Token

**DNS not resolving**
- Wait 1-5 minutes for DNS propagation
- Check that `proxied` is set to `true`
- Verify the Worker route matches your domain pattern

**Worker not responding**
- Confirm Worker is deployed: `wrangler deployments list --name your-worker`
- Check Worker route is configured: should show in dashboard under Workers & Pages → Routes
- Verify DNS A record exists and is proxied (orange cloud)

## Environment Variables

### Add Variables via Dashboard

1. Go to Workers & Pages → Your Worker → Settings → Variables
2. Add environment variables under "Environment Variables"
3. Redeploy your worker for changes to take effect

### Add Variables via CLI

Set environment variables using wrangler command:

```bash
# Set a single variable
wrangler secret put API_URL
# Enter value when prompted

# Or use environment variables in deployment
CLOUDFLARE_API_KEY="your-key" \
CLOUDFLARE_EMAIL="your-email" \
wrangler deploy .output/server/index.mjs \
  --site .output/public \
  --name your-app \
  --compatibility-date 2025-01-17 \
  --route "yourdomain.com/*"
```

Access environment variables in your code:

```tsx
// In your TanStack Start routes or server functions
const apiUrl = process.env.API_URL
const dbUrl = process.env.DATABASE_URL
```

### Secrets vs Environment Variables

**Environment Variables**: Non-sensitive configuration (API endpoints, feature flags)
- Visible in the dashboard
- Can be read by anyone with dashboard access

**Secrets**: Sensitive data (API keys, database passwords)
- Encrypted and not visible in dashboard
- Use `wrangler secret put SECRET_NAME` to add them

## Multiple Environments

### Development Environment

```bash
wrangler deploy .output/server/index.mjs \
  --site .output/public \
  --name your-app-dev \
  --env dev
```

### Production Environment

```bash
wrangler deploy .output/server/index.mjs \
  --site .output/public \
  --name your-app-prod \
  --env production \
  --route "yourdomain.com/*"
```

## Monitoring

### View Logs

```bash
wrangler tail your-app-name
```

### Metrics

View metrics in Cloudflare dashboard:
- Workers & Pages → Your Worker → Metrics

## Troubleshooting

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .output .nitro .tanstack
npm run build
```

### Deployment Fails

```bash
# Check wrangler status
wrangler whoami

# Re-authenticate if needed
wrangler logout
wrangler login
```

### Route Not Working

1. Verify route pattern in deployment command
2. Check DNS is proxied (orange cloud) in Cloudflare
3. Wait a few minutes for DNS propagation

## Performance Tips

1. **Enable HTTP/3**: Automatic on Cloudflare
2. **Compression**: Enabled by default
3. **Caching**: Use Cache API in Worker for static assets
4. **Bundle Size**: Check `.output/public` size, optimize if needed

## Cost

Cloudflare Workers Free Tier:
- 100,000 requests/day
- 10ms CPU time/request

Paid Plans:
- $5/month for 10M requests
- Additional $0.50 per million requests

## Further Reading

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Wrangler CLI Reference](https://developers.cloudflare.com/workers/wrangler/)
- [TanStack Start Deployment](https://tanstack.com/start/latest/docs/deployment)