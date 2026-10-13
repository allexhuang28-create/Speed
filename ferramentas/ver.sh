#!/bin/sh
# ver.sh <arquivo.jpg>...: imprime as imagens em base64 + enchimento (para o Claude salvar a saída em arquivo e ver)
T=0; for f in "$@"; do echo "IMG:$(base64 -w0 "$f"):FIM"; T=$((T + $(wc -c < "$f") * 4 / 3)); done
P=$((52000 - T)); [ $P -gt 0 ] && head -c $P /dev/zero | tr '\0' '.'
