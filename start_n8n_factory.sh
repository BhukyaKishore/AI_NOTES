#!/bin/bash

# Enable all runners (including Execute Command node)
export N8N_RUNNERS_ENABLED=all

# Optional: Disable default exclusion if needed (usually not required but safe to have)
export N8N_NODES_EXCLUDE=""

echo "Starting n8n with N8N_RUNNERS_ENABLED=all..."
n8n
