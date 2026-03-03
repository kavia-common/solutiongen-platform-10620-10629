#!/bin/bash
cd /home/kavia/workspace/code-generation/solutiongen-platform-10620-10629/frontend_app
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

