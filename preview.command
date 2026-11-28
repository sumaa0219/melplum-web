#!/bin/bash
# ダブルクリックでローカルプレビューを起動（終了はこのウィンドウで Ctrl+C）
cd "$(dirname "$0")"
( sleep 6; open "http://localhost:3000/cast" ) &
npm run dev
