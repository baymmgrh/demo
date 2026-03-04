#!/bin/bash
echo "=========================================="
echo "🏭 Starting ERP Demo Application"
echo "=========================================="

# Start backend
echo ""
echo "📡 Starting Flask Backend on port 5001..."
cd "$(dirname "$0")/backend"
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
else
    source venv/bin/activate
fi
python app.py &
BACKEND_PID=$!

# Start frontend
echo ""
echo "🎨 Starting React Frontend on port 4000..."
cd "$(dirname "$0")/frontend"
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi
npm run dev &
FRONTEND_PID=$!

echo ""
echo "=========================================="
echo "✅ Demo is running!"
echo "   Frontend: http://localhost:4000"
echo "   Backend:  http://localhost:5001"
echo "=========================================="
echo "Press Ctrl+C to stop both servers"

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" SIGINT SIGTERM
wait
