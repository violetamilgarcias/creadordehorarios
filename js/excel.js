// Utilidades flexibles de importación y exportación Excel (.xlsx) para FisioPlanner
window.FISIO_EXCEL = (() => {
    function normalizarTexto(txt) {
        return (txt || "")
            .toString()
            .trim()
            .toUpperCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    function detectarDiaEnTexto(texto, fallbackDia) {
        const norm = normalizarTexto(texto);
        if (norm.includes("LUNES")) return "LUNES";
        if (norm.includes("MARTES")) return "MARTES";
        if (norm.includes("MIERCOLES")) return "MIÉRCOLES";
        if (norm.includes("JUEVES")) return "JUEVES";
        if (norm.includes("VIERNES")) return "VIERNES";
        return fallbackDia;
    }

    function extraerHoraValida(row, horariosValidos, minToTime) {
        for (let col = 0; col < Math.min(3, row.length); col++) {
            const val = row[col];
            if (val === undefined || val === null || val === "") continue;

            let horaStr = "";
            if (typeof val === "number" && val > 0 && val < 1.5) {
                const totalMins = Math.round((val % 1) * 24 * 60);
                horaStr = minToTime(totalMins);
            } else {
                const match = val.toString().match(/(\d{1,2})[:h.](\d{2})/);
                if (match) {
                    horaStr = `${match[1].padStart(2, "0")}:${match[2]}`;
                }
            }

            if (horaStr && horariosValidos.includes(horaStr)) {
                return horaStr;
            }
        }
        return null;
    }

    function parseExcelWorkbook(arrayBuffer, fisiosList, alumnosList, diaPorDefecto, semanaActual) {
        const {
            ESTRUCTURA_INAMOVIBLE,
            PISCINA_SEMANA_1,
            PISCINA_SEMANA_2,
            HORARIOS_15MIN,
            minToTime
        } = window.FISIO_DATA;

        const data = new Uint8Array(arrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });

        const sesionesImportadas = { ...ESTRUCTURA_INAMOVIBLE };
        let contadorSesiones = 0;
        let alumnosNuevos = [];
        const fisiosNorm = fisiosList.map(f => ({ original: f, norm: normalizarTexto(f) }));
        const bloqueados = ["DESAYUNO", "RESPIRATORIO", "ECA", "SESION CLINICA", "INDIRECTO", "REUNION", "NO CONTRATADO", "PISCINA"];

        workbook.SheetNames.forEach(sheetName => {
            const worksheet = workbook.Sheets[sheetName];
            const jsonSheet = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
            if (!jsonSheet || jsonSheet.length < 2) return;

            // Hoja opcional de ALUMNOS
            if (normalizarTexto(sheetName).includes("ALUMNO")) {
                const header = (jsonSheet[0] || []).map(c => normalizarTexto(c));
                const idxNombre = header.findIndex(h => h.includes("NOMBRE") || h.includes("ALUMNO"));
                const idxCentro = header.findIndex(h => h.includes("CENTRO"));
                const idxCuota = header.findIndex(h => h.includes("CUOTA") || h.includes("SESION"));
                const idxFisio = header.findIndex(h => h.includes("FISIO"));
                const idxObs = header.findIndex(h => h.includes("OBS"));

                if (idxNombre !== -1) {
                    for (let r = 1; r < jsonSheet.length; r++) {
                        const row = jsonSheet[r];
                        if (!row || !row[idxNombre]) continue;
                        const nombre = row[idxNombre].toString().trim().toUpperCase();
                        if (!nombre) continue;
                        alumnosNuevos.push({
                            nombre,
                            centro: idxCentro !== -1 && row[idxCentro] ? row[idxCentro].toString().trim().toUpperCase() : "CEE",
                            cuota: idxCuota !== -1 && parseInt(row[idxCuota], 10) ? parseInt(row[idxCuota], 10) : 4,
                            fisioResponsable: idxFisio !== -1 && row[idxFisio] ? row[idxFisio].toString().trim().toUpperCase() : fisiosList[0],
                            fisioSecundario: fisiosList[1] || fisiosList[0],
                            observaciones: idxObs !== -1 && row[idxObs] ? row[idxObs].toString().trim() : "Importado desde Excel"
                        });
                    }
                    return;
                }
            }

            // Buscar cabecera de fisios en las primeras 25 filas
            let headerRowIdx = -1;
            const fisioCols = {};
            for (let r = 0; r < Math.min(25, jsonSheet.length); r++) {
                const row = jsonSheet[r];
                if (!row) continue;
                row.forEach((cell, colIdx) => {
                    if (cell !== undefined && cell !== null) {
                        const cleanVal = normalizarTexto(cell);
                        const matchFisio = fisiosNorm.find(f => cleanVal && (cleanVal === f.norm || cleanVal.includes(f.norm)));
                        if (matchFisio) {
                            headerRowIdx = r;
                            fisioCols[colIdx] = matchFisio.original;
                        }
                    }
                });
                if (headerRowIdx !== -1) break;
            }

            if (headerRowIdx === -1) return;

            const diaHoja = detectarDiaEnTexto(sheetName, diaPorDefecto);

            for (let r = headerRowIdx + 1; r < jsonSheet.length; r++) {
                const row = jsonSheet[r];
                if (!row || row.length === 0) continue;

                const horaStr = extraerHoraValida(row, HORARIOS_15MIN, minToTime);
                if (!horaStr) continue;

                Object.entries(fisioCols).forEach(([colIdx, fisio]) => {
                    const cellVal = row[colIdx];
                    if (cellVal && typeof cellVal === "string" && cellVal.trim().length > 1) {
                        const alumnoTexto = cellVal.trim();
                        const normTexto = normalizarTexto(alumnoTexto);
                        if (bloqueados.some(b => normTexto.includes(b))) return;

                        const alumnoEncontrado = alumnosList.find(a =>
                            normalizarTexto(a.nombre) === normTexto ||
                            normalizarTexto(a.nombre).includes(normTexto) ||
                            normTexto.includes(normalizarTexto(a.nombre).split(" ")[0])
                        );

                        const nombreFinal = alumnoEncontrado ? alumnoEncontrado.nombre : alumnoTexto.toUpperCase();
                        const key = `${fisio}_${diaHoja}_${horaStr}`;

                        sesionesImportadas[key] = {
                            tipo: "INDIVIDUAL",
                            label: nombreFinal,
                            alumno: nombreFinal,
                            duracion: 45
                        };
                        contadorSesiones++;
                    }
                });
            }
        });

        const piscinaActual = semanaActual === "1" ? PISCINA_SEMANA_1 : PISCINA_SEMANA_2;
        return {
            sesiones: { ...sesionesImportadas, ...piscinaActual },
            contadorSesiones,
            alumnosNuevos
        };
    }

    function exportarCuadranteExcel(sesiones, fisiosList, alumnosList, esPlantilla = false) {
        const { DIAS, HORARIOS_15MIN } = window.FISIO_DATA;
        const wb = XLSX.utils.book_new();

        DIAS.forEach(dia => {
            const rows = [["HORA", ...fisiosList]];
            HORARIOS_15MIN.forEach(hora => {
                const fila = [hora];
                fisiosList.forEach(fisio => {
                    if (esPlantilla) {
                        fila.push("");
                    } else {
                        const ses = sesiones[`${fisio}_${dia}_${hora}`];
                        fila.push(ses ? (ses.alumno || ses.label || "") : "");
                    }
                });
                rows.push(fila);
            });
            const ws = XLSX.utils.aoa_to_sheet(rows);
            XLSX.utils.book_append_sheet(wb, ws, dia);
        });

        // Hoja de Alumnos para que también pueda editarse/importarse desde Excel
        const alumnosRows = [["NOMBRE", "CENTRO", "CUOTA", "FISIO_PRINCIPAL", "OBSERVACIONES"]];
        alumnosList.forEach(a => {
            alumnosRows.push([a.nombre, a.centro, a.cuota, a.fisioResponsable, a.observaciones || ""]);
        });
        const wsAlumnos = XLSX.utils.aoa_to_sheet(alumnosRows);
        XLSX.utils.book_append_sheet(wb, wsAlumnos, "ALUMNOS");

        const fileName = esPlantilla ? "Plantilla_FisioPlanner.xlsx" : "Cuadrante_FisioPlanner.xlsx";
        XLSX.writeFile(wb, fileName);
    }

    return {
        parseExcelWorkbook,
        exportarCuadranteExcel
    };
})();
