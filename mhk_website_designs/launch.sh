#!/bin/bash

# MHK Tech Inc - Website Design Launcher
# Quick launcher for all three website designs

echo "🚀 MHK Tech Inc - Website Design Showcase"
echo "=========================================="
echo ""
echo "Select a design to open:"
echo ""
echo "1) Design 1: Glassmorphism & 3D Elements (Professional)"
echo "2) Design 2: Dark Cyberpunk Theme (Tech-Forward)"
echo "3) Design 3: Premium Gradient with 3D Isometric (Best Overall)"
echo "4) Open All Three"
echo "5) Exit"
echo ""
read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        echo "Opening Design 1: Glassmorphism..."
        open design1_glassmorphism.html
        ;;
    2)
        echo "Opening Design 2: Cyberpunk..."
        open design2_cyberpunk.html
        ;;
    3)
        echo "Opening Design 3: Premium Gradient..."
        open design3_premium.html
        ;;
    4)
        echo "Opening all three designs..."
        open design1_glassmorphism.html
        sleep 1
        open design2_cyberpunk.html
        sleep 1
        open design3_premium.html
        ;;
    5)
        echo "Goodbye!"
        exit 0
        ;;
    *)
        echo "Invalid choice. Please run again."
        exit 1
        ;;
esac

echo ""
echo "✨ Design opened in your default browser!"
echo "💬 Don't forget to try the AI chatbot (bottom right corner)"
