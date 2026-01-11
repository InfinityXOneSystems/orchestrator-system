#!/bin/bash
# ============================================
# INFINITY X AI - REHYDRATE SCRIPT
# ============================================
# MANDATORY EXECUTION AT SESSION START
# FAILURE TO EXECUTE = SYSTEM FAILURE
# ============================================

set -e

PROJECT_DIR="/home/ubuntu/infinity_x_ai"
GDRIVE_CONFIG="/home/ubuntu/.gdrive-rclone.ini"
GDRIVE_REMOTE="manus_google_drive"
GDRIVE_PATH="Infinity Workspace/System Index/infinity_x_ai"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${CYAN}"
echo "============================================"
echo "🔄 INFINITY X AI - REHYDRATION PROTOCOL"
echo "============================================"
echo -e "${NC}"

# Step 1: Navigate to project
echo -e "${YELLOW}[1/10] Navigating to project...${NC}"
cd "$PROJECT_DIR"
echo -e "${GREEN}✅ Location: $(pwd)${NC}"

# Step 2: Check mandatory files
echo -e "${YELLOW}[2/10] Checking mandatory files...${NC}"
REQUIRED_FILES=("README.md" "INDEX.md" "TODO.md" "MEMORY.md" "TALLY.md" "SYSTEM_LAW.md" "REHYDRATE.md")
MISSING=0
for file in "${REQUIRED_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        echo -e "${RED}❌ MISSING: $file${NC}"
        MISSING=$((MISSING + 1))
    else
        echo -e "${GREEN}✅ $file${NC}"
    fi
done

if [ $MISSING -gt 0 ]; then
    echo -e "${RED}⚠️ WARNING: $MISSING mandatory files missing!${NC}"
fi

# Step 3: Pull from Google Drive
echo -e "${YELLOW}[3/10] Syncing from Google Drive...${NC}"
if [ -f "$GDRIVE_CONFIG" ]; then
    rclone copy "$GDRIVE_REMOTE:$GDRIVE_PATH/" "$PROJECT_DIR/" --config "$GDRIVE_CONFIG" 2>/dev/null && \
        echo -e "${GREEN}✅ Google Drive sync complete${NC}" || \
        echo -e "${YELLOW}⚠️ Google Drive sync skipped${NC}"
else
    echo -e "${YELLOW}⚠️ Google Drive config not found, skipping${NC}"
fi

# Step 4: Pull from GitHub
echo -e "${YELLOW}[4/10] Pulling from GitHub...${NC}"
if [ -d ".git" ]; then
    git pull origin main 2>/dev/null && \
        echo -e "${GREEN}✅ GitHub pull complete${NC}" || \
        echo -e "${YELLOW}⚠️ GitHub pull skipped (no remote or conflicts)${NC}"
else
    echo -e "${YELLOW}⚠️ Not a git repository, skipping${NC}"
fi

# Step 5: Display README summary
echo -e "${YELLOW}[5/10] Reading README.md...${NC}"
if [ -f "README.md" ]; then
    head -20 README.md
    echo -e "${GREEN}✅ README loaded${NC}"
else
    echo -e "${RED}❌ README.md not found!${NC}"
fi

# Step 6: Display INDEX summary
echo -e "${YELLOW}[6/10] Loading INDEX.md (System Map)...${NC}"
if [ -f "INDEX.md" ]; then
    grep -E "^###|^##" INDEX.md | head -15
    echo -e "${GREEN}✅ INDEX loaded${NC}"
else
    echo -e "${RED}❌ INDEX.md not found!${NC}"
fi

# Step 7: Display TODO summary
echo -e "${YELLOW}[7/10] Checking TODO.md (Pending Tasks)...${NC}"
if [ -f "TODO.md" ]; then
    echo "Pending tasks:"
    grep -E "^\- \[ \]" TODO.md | head -10 || echo "No pending tasks"
    PENDING=$(grep -c "^\- \[ \]" TODO.md 2>/dev/null || echo "0")
    COMPLETED=$(grep -c "^\- \[x\]" TODO.md 2>/dev/null || echo "0")
    echo -e "${CYAN}📊 Tasks: $COMPLETED completed, $PENDING pending${NC}"
else
    echo -e "${RED}❌ TODO.md not found!${NC}"
fi

# Step 8: Display MEMORY summary
echo -e "${YELLOW}[8/10] Loading MEMORY.md (Knowledge Base)...${NC}"
if [ -f "MEMORY.md" ]; then
    grep -E "^###|^##" MEMORY.md | head -10
    echo -e "${GREEN}✅ MEMORY loaded${NC}"
else
    echo -e "${RED}❌ MEMORY.md not found!${NC}"
fi

# Step 9: Display last session from TALLY
echo -e "${YELLOW}[9/10] Reviewing TALLY.md (Last Session)...${NC}"
if [ -f "TALLY.md" ]; then
    echo "Last session:"
    tail -30 TALLY.md | head -20
    echo -e "${GREEN}✅ TALLY loaded${NC}"
else
    echo -e "${RED}❌ TALLY.md not found!${NC}"
fi

# Step 10: Sign-in reminder
echo -e "${YELLOW}[10/10] Sign-in Reminder...${NC}"
echo -e "${RED}"
echo "============================================"
echo "⚠️  MANDATORY: SIGN IN TO TALLY.md"
echo "============================================"
echo "Before starting ANY work, you MUST:"
echo "1. Add a new session entry to TALLY.md"
echo "2. Record your sign-in timestamp"
echo "3. List your objectives for this session"
echo "============================================"
echo -e "${NC}"

# Final status
echo -e "${CYAN}"
echo "============================================"
echo "📊 REHYDRATION COMPLETE"
echo "============================================"
echo "📁 Project: $PROJECT_DIR"
echo "📄 Total Files: $(find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.md" \) | wc -l)"
echo "🧪 Test Files: $(find . -name "*.test.ts" | wc -l)"
echo "📅 Timestamp: $(date -u '+%Y-%m-%d %H:%M:%S UTC')"
echo "============================================"
echo -e "${NC}"

echo -e "${GREEN}🚀 READY TO WORK - REMEMBER TO SIGN IN!${NC}"
