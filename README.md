# Sub-Par Function App

⚠️ **This is an intentionally outdated Azure Function App for demonstration purposes.**

This Node.js Azure Function App uses several **outdated configurations** that should be upgraded for production use.

## Outdated Configurations

| Configuration | Current (Outdated) | Recommended |
|---------------|-------------------|-------------|
| **Node.js Version** | 16 | 20 or 22 |
| **Extension Bundles** | `[2.*, 3.0.0)` | `[4.*, 5.0.0)` |

## Project Structure

```
sub-par-function-app/
├── host.json              # Function host configuration (outdated bundles)
├── local.settings.json    # Development settings
├── package.json           # Dependencies (Node 16 engine)
├── src/
│   └── functions/         # v4 programming model
│       ├── httpTrigger.js
│       └── timerTrigger.js
└── infra/                 # Bicep infrastructure
    ├── main.bicep         # Linux Consumption deployment
    └── main.bicepparam    # Parameters file
```

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start Azurite (required for timer trigger):
   ```bash
   azurite --silent --location c:\azurite --debug c:\azurite\debug.log
   ```

3. Start the function app:
   ```bash
   func start
   ```

4. Test the HTTP trigger:
   - http://localhost:7071/api/httpTrigger
   - http://localhost:7071/api/httpTrigger?name=YourName

## Deploying to Azure

1. Deploy infrastructure:
   ```bash
   az deployment group create \
     --resource-group <your-resource-group> \
     --template-file infra/main.bicep \
     --parameters infra/main.bicepparam
   ```

2. Deploy function code:
   ```bash
   func azure functionapp publish <function-app-name>
   ```

## Upgrading to Modern Standards

### 1. Update Node.js Version
- In `package.json`, change `"node": "~16"` to `"node": "~20"`
- In `infra/main.bicep`, change `linuxFxVersion: 'NODE|16'` to `linuxFxVersion: 'NODE|20'`

### 2. Update Extension Bundles
In `host.json`, change:
```json
"version": "[2.*, 3.0.0)"
```
to:
```json
"version": "[4.*, 5.0.0)"
```

## Known Issues with Outdated Configurations

1. **Node.js 16** - End of Life reached, security updates no longer provided
2. **Extension Bundles v2.x** - Missing newer binding features and bug fixes
