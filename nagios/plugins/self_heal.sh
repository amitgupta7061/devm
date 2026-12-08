#!/bin/bash
# ==============================================================
# Nagios Event Handler: Docker Container Self-Healing Script
# Works for both Host ($HOSTSTATE$) and Service ($SERVICESTATE$) events
# ==============================================================

STATE="$1"
STATE_TYPE="$2"
ATTEMPT="$3"
CONTAINER="$4"
LOG_FILE="/opt/nagios/var/self_heal.log"

case "$STATE" in
  DOWN|UNREACHABLE|CRITICAL|WARNING|UNKNOWN)
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] [NAGIOS SELF-HEAL] Detected $CONTAINER in $STATE ($STATE_TYPE attempt $ATTEMPT). Auto-healing..." >> "$LOG_FILE"
    /usr/local/bin/docker start "$CONTAINER" >> "$LOG_FILE" 2>&1 || /usr/local/bin/docker restart "$CONTAINER" >> "$LOG_FILE" 2>&1
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] [NAGIOS SELF-HEAL] Recovery executed for $CONTAINER." >> "$LOG_FILE"
    ;;
  UP|OK)
    if [ "$STATE_TYPE" = "HARD" ]; then
      echo "[$(date '+%Y-%m-%d %H:%M:%S')] [NAGIOS SELF-HEAL] $CONTAINER recovered and is $STATE." >> "$LOG_FILE"
    fi
    ;;
esac

exit 0
