#!/bin/sh
# pw.sh <script> args...  (roda no contêiner do Playwright; /w = pasta do site-speedco)
W=/home/umbrel/umbrel/home/Documents/site-speedco
docker run --rm --network bridge -v $W:/w -v /home/umbrel/umbrel/home/.backups-claude/pwt/node_modules:/w/node_modules:ro -w /w mcr.microsoft.com/playwright:v1.56.0-noble node "$@"
