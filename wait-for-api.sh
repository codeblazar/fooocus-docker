#!/bin/bash
# Wait for Fooocus API to be ready

echo "🔄 Waiting for Fooocus API to be ready..."
echo "   This may take 5-10 minutes for initial model downloads"

TIMEOUT=600  # 10 minutes
ELAPSED=0
INTERVAL=10

while [ $ELAPSED -lt $TIMEOUT ]; do
    if curl -s -o /dev/null -w "%{http_code}" http://localhost:8888/docs | grep -q "200"; then
        echo "✅ Fooocus API is ready!"
        echo "📊 Web UI: http://localhost:8888"
        echo "📋 Swagger: http://localhost:8888/docs"
        exit 0
    fi
    
    echo "⏱️  Still waiting... ($ELAPSED seconds elapsed)"
    sleep $INTERVAL
    ELAPSED=$((ELAPSED + INTERVAL))
done

echo "❌ Timeout waiting for API to be ready"
echo "💡 Check logs with: docker-compose logs -f fooocus-api"
exit 1
