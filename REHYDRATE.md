# INFINITY X AI - REHYDRATE PROTOCOL

## ⚠️ MANDATORY REHYDRATION - ENFORCED

**FAILURE TO REHYDRATE = SYSTEM FAILURE**

---

## 🔄 REHYDRATION PURPOSE

Rehydration ensures every new session starts with:
1. Full system context
2. Complete file awareness
3. Task continuity
4. Knowledge persistence
5. Proper sign-in/sign-out tracking

---

## 📁 MANDATORY FILE LOCATIONS

### Root Level (REQUIRED)
```
/home/ubuntu/infinity_x_ai/
├── README.md           ← Entry point - READ FIRST
├── INDEX.md            ← System map - READ SECOND
├── TODO.md             ← Task tracking - CHECK TASKS
├── MEMORY.md           ← Knowledge base - LOAD CONTEXT
├── TALLY.md            ← Session timesheet - SIGN IN
├── REHYDRATE.md        ← This file - FOLLOW PROTOCOL
└── SYSTEM_LAW.md       ← Master rules - ENFORCE
```

### Server Systems
```
/home/ubuntu/infinity_x_ai/server/
├── routers.ts          ← tRPC API routes
├── db.ts               ← Database helpers
├── googleWorkspace.ts  ← Google Workspace integration
├── googleCloud.ts      ← GCP services
├── manusMCP.ts         ← Manus MCP tools
├── aiTeam.ts           ← AI agent team config
├── swarmAI.ts          ← Swarm AI framework
├── metaOrchestrator.ts ← Global orchestration
├── orchestrator.ts     ← System orchestrator
├── validation.ts       ← 3-step validation
├── automationPipeline.ts ← CI/CD automation
├── garageSaleAutomation.ts ← Garage sale system
├── realEstateEngine.ts ← RE intelligence
├── loanEngine.ts       ← Loan intelligence
├── docSyncEngine.ts    ← Document sync
└── multiDomainSSO.ts   ← Multi-domain auth
```

### Agent Folders (REQUIRED STRUCTURE)
```
/home/ubuntu/infinity_x_ai/agents/
├── echo/               ← Executive AI Assistant
│   ├── blueprint.md    ← Agent definition
│   ├── memory.md       ← Emotional memory
│   ├── config.ts       ← Technical config
│   ├── avatar/         ← AI avatar assets
│   └── voice/          ← AI voice config
├── athena/
├── wolfgang/
├── musk-os/
├── leadgen-alpha/
├── docsync-prime/
├── voice-agent/
├── email-agent/
├── realestate-intel/
├── loan-intel/
├── market-intel/
└── predict-engine/
```

### Documentation
```
/home/ubuntu/infinity_x_ai/docs/
├── INVESTOR_PACKET.md
├── REAL_ESTATE_INTELLIGENCE.md
├── LOAN_INTELLIGENCE.md
├── AI_GARAGE_SALE.md
└── INFINITYXAI_DESIGN_SPEC.md
```

### Shared Configuration
```
/home/ubuntu/infinity_x_ai/shared/
├── globalMetaSuite.ts  ← Global system config
├── systemConfig.ts     ← Integration config
└── const.ts            ← Constants
```

### Database Schema
```
/home/ubuntu/infinity_x_ai/drizzle/
└── schema.ts           ← All database tables
```

### Client (Modular - No Visual Effects)
```
/home/ubuntu/infinity_x_ai/client/src/
├── App.tsx             ← Routes
├── pages/              ← Page components
└── components/         ← UI components
```

### External Repositories (GitHub)
```
InfinityXOneSystems/
├── infinity-frontend/infinity-matrix/  ← Frontend patterns
├── infinity-xos/                       ← System architecture
├── autonomous_builder/                 ← Master prompts
├── automation/                         ← Dashboard docs
├── alpha-gpt-orchestrator/             ← Orchestrator
└── auto-bootstrap/                     ← Bootstrap scripts
```

### Google Workspace
```
manus_google_drive:/
├── Infinity Workspace/
│   └── System Index/   ← Synced documentation
└── {other folders}
```

---

## 🚀 REHYDRATE SCRIPT

Execute this script at EVERY session start:

```bash
#!/bin/bash
# INFINITY X AI - REHYDRATE SCRIPT
# MANDATORY EXECUTION AT SESSION START

echo "🔄 REHYDRATING INFINITY X AI SYSTEM..."
echo "=================================="

# Step 1: Navigate to project
cd /home/ubuntu/infinity_x_ai

# Step 2: Check mandatory files exist
echo "📋 Checking mandatory files..."
REQUIRED_FILES=("README.md" "INDEX.md" "TODO.md" "MEMORY.md" "TALLY.md" "SYSTEM_LAW.md" "REHYDRATE.md")
for file in "${REQUIRED_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        echo "❌ MISSING: $file - CREATING..."
        touch "$file"
    else
        echo "✅ EXISTS: $file"
    fi
done

# Step 3: Pull from Google Drive
echo "📥 Syncing from Google Drive..."
rclone sync manus_google_drive:"Infinity Workspace/System Index/" ./sync_temp/ --config /home/ubuntu/.gdrive-rclone.ini 2>/dev/null || echo "⚠️ Drive sync skipped"

# Step 4: Pull from GitHub
echo "📥 Pulling from GitHub..."
git pull origin main 2>/dev/null || echo "⚠️ Git pull skipped"

# Step 5: Display system status
echo ""
echo "📊 SYSTEM STATUS"
echo "=================================="
echo "📁 Project: $(pwd)"
echo "📄 Files: $(find . -type f -name "*.ts" -o -name "*.tsx" -o -name "*.md" | wc -l)"
echo "🧪 Tests: $(find . -name "*.test.ts" | wc -l)"
echo ""

# Step 6: Display TODO summary
echo "📋 TODO SUMMARY"
echo "=================================="
grep -E "^\- \[ \]" TODO.md 2>/dev/null | head -10 || echo "No pending tasks"
echo ""

# Step 7: Display last session
echo "🕐 LAST SESSION"
echo "=================================="
tail -20 TALLY.md 2>/dev/null | head -10 || echo "No session history"
echo ""

# Step 8: Prompt for sign-in
echo "⚠️ MANDATORY: Sign in to TALLY.md before starting work"
echo "=================================="
echo "🔄 REHYDRATION COMPLETE"
```

---

## 📝 REHYDRATION CHECKLIST

### On Every Session Start:
- [ ] Navigate to `/home/ubuntu/infinity_x_ai`
- [ ] Read `README.md`
- [ ] Check `INDEX.md` for system map
- [ ] Review `MEMORY.md` for context
- [ ] Check `TODO.md` for pending tasks
- [ ] Review `TALLY.md` for last session
- [ ] **SIGN IN to TALLY.md** (MANDATORY)
- [ ] Sync from Google Drive
- [ ] Pull from GitHub
- [ ] Verify all mandatory files exist

### On Every Session End:
- [ ] Update `TODO.md` with completed tasks
- [ ] Update `MEMORY.md` with new knowledge
- [ ] **SIGN OUT in TALLY.md** (MANDATORY)
- [ ] Push to GitHub
- [ ] Sync to Google Drive
- [ ] Verify sync complete

---

## 🚨 ENFORCEMENT

### Violations:
- **No Rehydration** = Context Loss = FAILURE
- **No Sign In** = Session Invalid = FAILURE
- **No Sign Out** = Session Incomplete = FAILURE
- **No Sync** = Data Loss Risk = FAILURE

### Recovery:
1. Execute rehydrate script immediately
2. Sign in retroactively with explanation
3. Complete all pending syncs
4. Document recovery in TALLY.md

---

## 🔗 QUICK COMMANDS

```bash
# Rehydrate
cd /home/ubuntu/infinity_x_ai && cat REHYDRATE.md

# Check status
cd /home/ubuntu/infinity_x_ai && cat INDEX.md

# View tasks
cd /home/ubuntu/infinity_x_ai && grep -E "^\- \[" TODO.md

# View sessions
cd /home/ubuntu/infinity_x_ai && cat TALLY.md

# Sync to Drive
rclone sync /home/ubuntu/infinity_x_ai/ manus_google_drive:"Infinity Workspace/System Index/infinity_x_ai/" --config /home/ubuntu/.gdrive-rclone.ini

# Push to GitHub
cd /home/ubuntu/infinity_x_ai && git add -A && git commit -m "Session sync" && git push
```

---

**REHYDRATE FIRST. WORK SECOND. ALWAYS.**
