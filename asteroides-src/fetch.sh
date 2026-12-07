#!/usr/bin/env bash
# Descarga de JPL Horizons (NASA) los datos de los asteroides y centauros de la carta,
# y de Júpiter y Saturno, cuyas fórmulas aproximadas se desvían varios minutos de arco.
# Los archivos quedan en asteroides-src/horizons/ y no se suben al repositorio (son ~11 MB);
# después, node asteroides-src/build.js genera js/data-asteroides.js.
#   - elementos-<id>.txt: elementos orbitales heliocéntricos (eclíptica J2000) cada 30 días, 1900–2100.
#   - posiciones-<id>.txt: posición aparente vista desde la Tierra cada 7 años, para comprobar el cálculo.
#   - luna-elementos.txt: órbita osculante de la Luna en algunas fechas, para comprobar el nodo y la Lilith verdaderos.
#
#   ./fetch.sh                 lo baja todo
#   ./fetch.sh jupiter saturn  baja solo esos cuerpos (luna para el archivo de la Luna)
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p horizons

API='https://ssd.jpl.nasa.gov/api/horizons.api'
BODIES='chiron:2060 ceres:1 pallas:2 juno:3 vesta:4 psyche:16 eros:433 icarus:1566 pholus:5145 nessus:7066 chariklo:10199 eris:136199'
# Baricentros de Júpiter y de Saturno: a esa distancia, la diferencia con el centro del planeta no llega a 0,01″.
PLANETS='jupiter:5 saturn:6'
ONLY=" $* "

skip() { [ "$ONLY" != "  " ] && [[ "$ONLY" != *" $1 "* ]]; }

ask() { # $1 archivo de salida; el resto, parámetros de Horizons
  local out=$1; shift
  local args=()
  for pair in "$@"; do args+=(--data-urlencode "$pair"); done
  curl -sS --fail --max-time 300 -G "$API" --data-urlencode 'format=text' "${args[@]}" -o "horizons/$out"
  grep -q '\$\$SOE' "horizons/$out" || { echo "Horizons no devolvió datos en $out:"; head -40 "horizons/$out"; exit 1; }
  echo "ok $out $(wc -c < "horizons/$out") bytes"
}

elements() { # $1 id, $2 COMMAND de Horizons
  ask "elementos-$1.txt" "COMMAND='$2'" "OBJ_DATA='NO'" "MAKE_EPHEM='YES'" "EPHEM_TYPE='ELEMENTS'" \
    "CENTER='500@10'" "START_TIME='1900-01-01'" "STOP_TIME='2100-01-01'" "STEP_SIZE='30 d'" \
    "REF_PLANE='ECLIPTIC'" "REF_SYSTEM='ICRF'" "OUT_UNITS='AU-D'" "CSV_FORMAT='YES'" "TP_TYPE='ABSOLUTE'"
}

for pair in $BODIES; do
  id=${pair%%:*}; number=${pair##*:}
  skip "$id" && continue
  # «1;» es el asteroide número 1; sin el punto y coma, Horizons buscaría un cuerpo mayor.
  elements "$id" "$number;"
  ask "posiciones-$id.txt" "COMMAND='$number;'" "OBJ_DATA='NO'" "MAKE_EPHEM='YES'" "EPHEM_TYPE='OBSERVER'" \
    "CENTER='500@399'" "START_TIME='1901-03-07'" "STOP_TIME='2099-12-01'" "STEP_SIZE='2557 d'" \
    "QUANTITIES='31'" "CSV_FORMAT='YES'" "ANG_FORMAT='DEG'" "EXTRA_PREC='YES'"
done

for pair in $PLANETS; do
  id=${pair%%:*}; number=${pair##*:}
  skip "$id" && continue
  elements "$id" "$number"
done

skip luna || ask 'luna-elementos.txt' "COMMAND='301'" "OBJ_DATA='NO'" "MAKE_EPHEM='YES'" "EPHEM_TYPE='ELEMENTS'" \
  "CENTER='500@399'" "START_TIME='1901-03-07'" "STOP_TIME='2099-12-01'" "STEP_SIZE='733 d'" \
  "REF_PLANE='ECLIPTIC'" "REF_SYSTEM='ICRF'" "OUT_UNITS='KM-S'" "CSV_FORMAT='YES'" "TP_TYPE='ABSOLUTE'"
