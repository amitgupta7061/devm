#!/bin/bash
# ==============================================================
# Nagios Event Handler: Docker Container Self-Healing Script
# Usage: self_heal.sh $SERVICESTATE$ $SERVICESTATETYPE$ $SERVICEATTEMPT$ $CONTAINER_NAME$
# ==============================================================

STATE="$1"
STATE_TYPE="$2"
ATTEMPT="$3"
CONTAINER="$4"
LOG_FILE="/opt/nagios/var/self_heal.log"

case "$STATE" in
  CRITICAL|WARNING|UNKNOWN)
    # Trigger self-healing on HARD state or on 2nd SOFT retry
    if [ "$STATE_TYPE" = "HARD" ] || { [ "$STATE_TYPE" = "SOFT" ] && [ "$ATTEMPT" -ge 2 ]; }; then
      echo "[$(date '+%Y-%m-%d %H:%M:%S')] [NAGIOS SELF-HEAL] Detected $CONTAINER in $STATE ($STATE_TYPE attempt $ATTEMPT). Attempting recovery..." >> "$LOG_FILE"
      /usr/local/bin/docker start "$CONTAINER" >> "$LOG_FILE" 2>&1 || /usr/local/bin/docker restart "$CONTAINER" >> "$LOG_FILE" 2>&1
      echo "[$(date '+%Y-%m-%d %H:%M:%S')] [NAGIOS SELF-HEAL] Recovery command completed for $CONTAINER." >> "$LOG_FILE"
    fi
    ;;
  OK)
    if [ "$STATE_TYPE" = "HARD" ]; then
      echo "[$(date '+%Y-%m-%d %H:%M:%S')] [NAGIOS SELF-HEAL] $CONTAINER recovered and is OK." >> "$LOG_FILE"
    fi
    ;;
esac

exit 0
