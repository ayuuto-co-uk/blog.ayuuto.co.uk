#!/usr/bin/env bash
# hugo server --bind 0.0.0.0 --port=8080 --cleanDestinationDir --printPathWarnings --disableFastRender
hugo server --baseURL http://0.0.0.0:8080 --bind 0.0.0.0 --port=8080 --cleanDestinationDir --printPathWarnings --disableFastRender --ignoreCache=true --minify=false --gc=true --enableGitInfo=true 

