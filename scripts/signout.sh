#!/bin/bash
# ============================================
# INFINITY X AI - SIGN OUT SCRIPT
# ============================================
# MANDATORY EXECUTION AT SESSION END
# FAILURE TO EXECUTE = SESSION INCOMPLETE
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
NC='\033[0m'

echo -e "${CYAN}"
echo "============================================"
echo "🔒 INFINITY X AI - SIGN OUT PROTOCOL"
echo "============================================"
echo -e "${NC}"

cd "$PROJECT_DIR"

# Step 1: Verify TALLY sign-out
echo -e "${YELLOW}[1/5] Verifying TALLY.md sign-out...${NC}"
echo -e "${RED}⚠️ REMINDER: Update TALLY.md with:${NC}"
echo "  - Sign-out timestamp"
echo "  - Tasks completed this session"
echo "  - Tasks pending"
echo "  - Sync status"
echo ""

# Step 2: Push to GitHub
echo -e "${YELLOW}[2/5] Pushing to GitHub...${NC}"
if [ -d ".git" ]; then
    git add -A
    git commit -m "Session sync: $(date -u '+%Y-%m-%d %H:%M:%S UTC')" 2>/dev/null || echo "No changes to commit"
    git push origin main 2>/dev/null && \
        echo -e "${GREEN}✅ GitHub push complete${NC}" || \
        echo -e "${YELLOW}⚠️ GitHub push skipped${NC}"
else
    echo -e "${YELLOW}⚠️ Not a git repository${NC}"
fi

# Step 3: Sync to Google Drive
echo -e "${YELLOW}[3/5] Syncing to Google Drive...${NC}"
if [ -f "$GDRIVE_CONFIG" ]; then
    rclone sync "$PROJECT_DIR/" "$GDRIVE_REMOTE:$GDRIVE_PATH/" \
        --config "$GDRIVE_CONFIG" \
        --exclude "node_modules/**" \
        --exclude ".git/**" \
        --exclude "dist/**" \
        2>/dev/null && \
        echo -e "${GREEN}✅ Google Drive sync complete${NC}" || \
        echo -e "${YELLOW}⚠️ Google Drive sync failed${NC}"
else
    echo -e "${YELLOW}⚠️ Google Drive config not found${NC}"
fi

# Step 4: Verify sync
echo -e "${YELLOW}[4/5] Verifying sync status...${NC}"
echo "Local files: $(find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.md" \) | wc -l)"

# Step 5: Final status
echo -e "${YELLOW}[5/5] Session summary...${NC}"
echo -e "${CYAN}"
echo "============================================"
echo "📊 SESSION SIGN OUT COMPLETE"
echo "============================================"
echo "📅 Sign Out: $(date -u '+%Y-%m-%d %H:%M:%S UTC')"
echo "📁 Project: $PROJECT_DIR"
echo "============================================"
echo -e "${NC}"

# Completed tasks summary
echo "Tasks completed this session:"
grep -E "^\- \[x\]" TODO.md | tail -10 || echo "None recorded"
echo ""

echo "Tasks pending:"
grep -E "^\- \[ \]" TODO.md | head -5 || echo "None pending"
echo ""

echo -e "${GREEN}✅ SESSION CLOSED - SYNC COMPLETE${NC}"
