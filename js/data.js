// Datos iniciales y utilidades horarias de FisioPlanner
window.FISIO_DATA = (() => {
    const FISIOTERAPEUTAS_INICIALES = [
        "SANDRA", "ANGELA", "VIOLETA", "FERNANDO",
        "BERTA", "ESTHER", "NOELIA", "CHIARA", "ANA", "JUAN"
    ];

    const DIAS = ["LUNES", "MARTES", "MIÉRCOLES", "JUEVES", "VIERNES"];

    const HORARIOS_15MIN = [
        "09:00", "09:15", "09:30", "09:45",
        "10:00", "10:15", "10:30", "10:45",
        "11:00", "11:15", "11:30", "11:45",
        "12:00", "12:15", "12:30", "12:45",
        "13:00", "13:15", "13:30", "13:45",
        "14:00", "14:15", "14:30", "14:45",
        "15:00", "15:15", "15:30", "15:45",
        "16:00"
    ];

    const CATALOGO_ALUMNOS_INICIAL = [
        { id: 1, nombre: "MARIO ÁLVAREZ", centro: "CEE", cuota: 4, fisioResponsable: "SANDRA", fisioSecundario: "ANGELA", observaciones: "3 ind + 1 taller. Prefiere mañanas" },
        { id: 2, nombre: "DIANA APARICIO", centro: "CEE", cuota: 3, fisioResponsable: "VIOLETA", fisioSecundario: "FERNANDO", observaciones: "3 sesiones individuales" },
        { id: 3, nombre: "HÉCTOR ARAGÓN", centro: "CEE", cuota: 4, fisioResponsable: "FERNANDO", fisioSecundario: "BERTA", observaciones: "2 ind + 2 taller" },
        { id: 4, nombre: "VEGA AROCHENA", centro: "CEE", cuota: 4, fisioResponsable: "BERTA", fisioSecundario: "ESTHER", observaciones: "Alumno nuevo" },
        { id: 5, nombre: "ALBA BIENZOBA", centro: "CEE", cuota: 4, fisioResponsable: "ESTHER", fisioSecundario: "NOELIA", observaciones: "3 ind + 1 taller" },
        { id: 6, nombre: "AYLA CASANLENGUA", centro: "CEE", cuota: 4, fisioResponsable: "NOELIA", fisioSecundario: "CHIARA", observaciones: "4 sesiones ind" },
        { id: 7, nombre: "MANUEL COLMENAR", centro: "CEE", cuota: 4, fisioResponsable: "CHIARA", fisioSecundario: "ANA", observaciones: "3 ind + 1 taller" },
        { id: 8, nombre: "ROCÍO DE JODRA", centro: "CEE", cuota: 4, fisioResponsable: "ANA", fisioSecundario: "JUAN", observaciones: "3 ind + 1 taller" },
        { id: 9, nombre: "ETHAN ELEY", centro: "CEE", cuota: 4, fisioResponsable: "FERNANDO", fisioSecundario: "SANDRA", observaciones: "Ruta llega 10:15. No asignarle antes. Logo Jue 15:00" },
        { id: 10, nombre: "NICOLÁS ELIAS", centro: "CEE", cuota: 4, fisioResponsable: "JUAN", fisioSecundario: "ANGELA", observaciones: "3 ind + 1 taller" },
        { id: 11, nombre: "VALENTINA ERQUIAGA", centro: "CEE", cuota: 4, fisioResponsable: "ANGELA", fisioSecundario: "VIOLETA", observaciones: "Llega en ruta 10:45. 3 ind + 1 taller" },
        { id: 12, nombre: "SARA ESTEPA", centro: "CEE", cuota: 4, fisioResponsable: "BERTA", fisioSecundario: "FERNANDO", observaciones: "3 ind + 1 taller. Logo Mié 11:30, TO Jue 10:30" },
        { id: 13, nombre: "MARCOS FERNÁNDEZ", centro: "CEE", cuota: 4, fisioResponsable: "VIOLETA", fisioSecundario: "SANDRA", observaciones: "Llega 10:00. Logo Mar 12:15. Comer en 1er turno" },
        { id: 14, nombre: "NICOLÁS GALLEGO", centro: "CEE", cuota: 4, fisioResponsable: "NOELIA", fisioSecundario: "ESTHER", observaciones: "Comer 1er turno (siesta)" },
        { id: 15, nombre: "ÁLVARO ALDA", centro: "CDR", cuota: 4, fisioResponsable: "SANDRA", fisioSecundario: "NOELIA", observaciones: "Fisio a las 13:45. No llega a piscina de ruta" },
        { id: 16, nombre: "ANTONIO POZO", centro: "CDR", cuota: 4, fisioResponsable: "CHIARA", fisioSecundario: "FERNANDO", observaciones: "3 ind + 1 taller" },
        { id: 17, nombre: "LAURA BALLESTEROS", centro: "CDR", cuota: 4, fisioResponsable: "ESTHER", fisioSecundario: "BERTA", observaciones: "Padres la traen entre 9:30 y 10:00" },
        { id: 18, nombre: "SILVIA BORRÁS", centro: "CDR", cuota: 4, fisioResponsable: "SANDRA", fisioSecundario: "ANGELA", observaciones: "Piscina Mar 9:45 Sem 2" },
        { id: 19, nombre: "MANUEL CAÑÓN", centro: "CDR", cuota: 4, fisioResponsable: "ANA", fisioSecundario: "JUAN", observaciones: "Ir al baño a las 10:45" },
        { id: 20, nombre: "ANTONIO CARBONELL", centro: "CDR", cuota: 4, fisioResponsable: "ANGELA", fisioSecundario: "VIOLETA", observaciones: "Llega a las 9:00" },
        { id: 21, nombre: "EDUARDO CARRASCOSA", centro: "CDR", cuota: 4, fisioResponsable: "NOELIA", fisioSecundario: "BERTA", observaciones: "3 ind + 1 taller" },
        { id: 22, nombre: "MARÍA CERNUDA", centro: "CDR", cuota: 4, fisioResponsable: "NOELIA", fisioSecundario: "SANDRA", observaciones: "3 ind + 1 taller" },
        { id: 23, nombre: "NATALIA DE LAMA", centro: "CDR", cuota: 1, fisioResponsable: "CHIARA", fisioSecundario: "ANA", observaciones: "1 sesión semanal. Comer en último turno" },
        { id: 24, nombre: "IGNACIO DE LA PEÑA", centro: "CDR", cuota: 4, fisioResponsable: "BERTA", fisioSecundario: "ESTHER", observaciones: "Baño a las 10:45" },
        { id: 25, nombre: "PILAR DE LA PLAZA", centro: "CDR", cuota: 4, fisioResponsable: "FERNANDO", fisioSecundario: "JUAN", observaciones: "Comer 1er turno. Fisio a última hora en silla" },
        { id: 26, nombre: "LUCÍA VELASCO", centro: "CDR", cuota: 4, fisioResponsable: "NOELIA", fisioSecundario: "SANDRA", observaciones: "No fisio después de comer. TO Lun 11:30" },
        { id: 27, nombre: "LUCÍA BUSTAMANTE", centro: "CDR", cuota: 4, fisioResponsable: "ESTHER", fisioSecundario: "FERNANDO", observaciones: "No fisio a las 14:30" },
        { id: 28, nombre: "CARLOS GIL", centro: "CDR", cuota: 4, fisioResponsable: "VIOLETA", fisioSecundario: "ANGELA", observaciones: "4 sesiones individuales" },
        { id: 29, nombre: "SERGIO GISBERT", centro: "CDR", cuota: 4, fisioResponsable: "FERNANDO", fisioSecundario: "BERTA", observaciones: "Llega a las 8:25" },
        { id: 30, nombre: "KIKE", centro: "CEE", cuota: 4, fisioResponsable: "NOELIA", fisioSecundario: "SANDRA", observaciones: "Desayuna a las 11:00" },
        { id: 31, nombre: "PABLO", centro: "CEE", cuota: 4, fisioResponsable: "SANDRA", fisioSecundario: "NOELIA", observaciones: "Piscina Lunes" },
        { id: 32, nombre: "GONZALO", centro: "CEE", cuota: 4, fisioResponsable: "SANDRA", fisioSecundario: "NOELIA", observaciones: "Piscina Lunes" },
        { id: 33, nombre: "ANDRÉS GUARDE", centro: "CDR", cuota: 4, fisioResponsable: "CHIARA", fisioSecundario: "ANA", observaciones: "Llega >9:30. Comer 1er turno" },
        { id: 34, nombre: "JAIME", centro: "CEE", cuota: 4, fisioResponsable: "ESTHER", fisioSecundario: "JUAN", observaciones: "Llega 10:30 (Jue 10:45 por fisio). Desayuna 11:00" },
        { id: 35, nombre: "LOLA", centro: "CEE", cuota: 4, fisioResponsable: "BERTA", fisioSecundario: "ESTHER", observaciones: "Comer en 1er turno" },
        { id: 36, nombre: "SOFÍA PATRICIO", centro: "CEE", cuota: 4, fisioResponsable: "SANDRA", fisioSecundario: "FERNANDO", observaciones: "Llega cuando quiere. Comer entre 12:30 y 14:30" }
    ];

    const HORARIOS_OTRAS_DISCIPLINAS = [
        { alumno: "MARIO ÁLVAREZ", dia: "LUNES", hora: "10:30", duracion: 45, disciplina: "Logopedia" },
        { alumno: "ETHAN ELEY", dia: "JUEVES", hora: "15:00", duracion: 45, disciplina: "Logopedia" },
        { alumno: "SARA ESTEPA", dia: "MIÉRCOLES", hora: "11:30", duracion: 45, disciplina: "Logopedia" },
        { alumno: "SARA ESTEPA", dia: "JUEVES", hora: "10:30", duracion: 45, disciplina: "Terapia Ocupacional" },
        { alumno: "LUCÍA VELASCO", dia: "LUNES", hora: "11:30", duracion: 45, disciplina: "Terapia Ocupacional" },
        { alumno: "MARCOS FERNÁNDEZ", dia: "MARTES", hora: "12:15", duracion: 45, disciplina: "Logopedia" }
    ];

    const ESTRUCTURA_INAMOVIBLE = {
        "SANDRA_LUNES_09:00": { tipo: "COORDINACION", label: "Coord. Servicios", bloqueo: true, duracion: 45 },
        "SANDRA_MARTES_09:00": { tipo: "COORDINACION", label: "SESIÓN CLÍNICA", bloqueo: true, duracion: 45 },
        "SANDRA_JUEVES_09:00": { tipo: "COORDINACION", label: "INDIRECTO CEE", bloqueo: true, duracion: 45 },
        "SANDRA_VIERNES_09:00": { tipo: "COORDINACION", label: "REUNIÓN EQUIPO", bloqueo: true, duracion: 45 },
        "VIOLETA_LUNES_09:45": { tipo: "COORDINACION", label: "ECA", bloqueo: true, duracion: 45 },
        "VIOLETA_MARTES_09:45": { tipo: "COORDINACION", label: "ECA", bloqueo: true, duracion: 45 },

        "ANGELA_LUNES_09:45": { tipo: "RESPI", label: "RESPIRATORIO", bloqueo: true, duracion: 45 },
        "NOELIA_MARTES_09:45": { tipo: "RESPI", label: "RESPIRATORIO", bloqueo: true, duracion: 45 },
        "ESTHER_MIÉRCOLES_09:45": { tipo: "RESPI", label: "RESPIRATORIO", bloqueo: true, duracion: 45 },
        "CHIARA_JUEVES_09:45": { tipo: "RESPI", label: "RESPIRATORIO", bloqueo: true, duracion: 45 },
        "JUAN_VIERNES_09:45": { tipo: "RESPI", label: "RESPIRATORIO", bloqueo: true, duracion: 45 },

        "SANDRA_LUNES_11:15": { tipo: "DESAYUNO", label: "Desayuno", bloqueo: true, duracion: 15 },
        "ANGELA_LUNES_11:15": { tipo: "DESAYUNO", label: "Desayuno", bloqueo: true, duracion: 15 },
        "VIOLETA_LUNES_11:15": { tipo: "DESAYUNO", label: "Desayuno", bloqueo: true, duracion: 15 },
        "FERNANDO_LUNES_11:15": { tipo: "DESAYUNO", label: "Desayuno", bloqueo: true, duracion: 15 },
        "BERTA_LUNES_11:15": { tipo: "DESAYUNO", label: "Desayuno", bloqueo: true, duracion: 15 },
        "ESTHER_LUNES_11:15": { tipo: "DESAYUNO", label: "Desayuno", bloqueo: true, duracion: 15 },
        "NOELIA_LUNES_11:15": { tipo: "DESAYUNO", label: "Desayuno", bloqueo: true, duracion: 15 },
        "CHIARA_LUNES_11:15": { tipo: "DESAYUNO", label: "Desayuno", bloqueo: true, duracion: 15 },
        "ANA_LUNES_11:15": { tipo: "DESAYUNO", label: "Desayuno", bloqueo: true, duracion: 15 },
        "JUAN_LUNES_11:15": { tipo: "DESAYUNO", label: "Desayuno", bloqueo: true, duracion: 15 },

        "BERTA_LUNES_09:45": { tipo: "DESAHABILITADO", label: "No contratado", bloqueo: true, duracion: 45 }
    };

    const DETALLE_PISCINA_HORARIOS = [
        { turno: 1, vestuarioEntrada: "09:45", aguaEntrada: "09:50", aguaSalida: "10:20", aulaLlegada: "10:35" },
        { turno: 1, vestuarioEntrada: "09:55", aguaEntrada: "10:00", aguaSalida: "10:30", aulaLlegada: "10:45" },
        { turno: 2, vestuarioEntrada: "10:15", aguaEntrada: "10:30", aguaSalida: "11:00", aulaLlegada: "11:15" },
        { turno: 2, vestuarioEntrada: "10:25", aguaEntrada: "10:40", aguaSalida: "11:05", aulaLlegada: "11:20" },
        { turno: 3, vestuarioEntrada: "10:45", aguaEntrada: "11:00", aguaSalida: "11:30", aulaLlegada: "11:45" },
        { turno: 3, vestuarioEntrada: "11:05", aguaEntrada: "11:20", aguaSalida: "11:45", aulaLlegada: "12:00" },
        { turno: 4, vestuarioEntrada: "11:20", aguaEntrada: "11:30", aguaSalida: "12:00", aulaLlegada: "12:15" },
        { turno: 4, vestuarioEntrada: "11:40", aguaEntrada: "11:50", aguaSalida: "12:20", aulaLlegada: "12:35" }
    ];

    const PISCINA_SEMANA_1 = {
        "NOELIA_LUNES_09:45": { tipo: "PISCINA", label: "PISCINA (KIKE)", alumno: "KIKE", bloqueo: true, duracion: 45, horaAgua: "09:50-10:20" },
        "SANDRA_LUNES_09:45": { tipo: "PISCINA", label: "PISCINA (PABLO)", alumno: "PABLO", bloqueo: true, duracion: 45, horaAgua: "10:00-10:30" },
        "NOELIA_LUNES_10:30": { tipo: "PISCINA", label: "PISCINA (GALLEGO)", alumno: "NICOLÁS GALLEGO", bloqueo: true, duracion: 45, horaAgua: "10:30-11:00" },
        "SANDRA_LUNES_10:30": { tipo: "PISCINA", label: "PISCINA (GONZALO)", alumno: "GONZALO", bloqueo: true, duracion: 45, horaAgua: "10:40-11:05" },
        "BERTA_MARTES_09:45": { tipo: "PISCINA", label: "PISCINA (INÉS)", alumno: "INÉS", bloqueo: true, duracion: 45, horaAgua: "09:50-10:20" },
        "BERTA_MARTES_10:30": { tipo: "PISCINA", label: "PISCINA (LARRAURI)", alumno: "LARRAURI", bloqueo: true, duracion: 45, horaAgua: "10:30-11:00" },
        "VIOLETA_MIÉRCOLES_09:45": { tipo: "PISCINA", label: "PISCINA (EMMA)", alumno: "EMMA", bloqueo: true, duracion: 45, horaAgua: "09:50-10:20" },
        "VIOLETA_MIÉRCOLES_10:30": { tipo: "PISCINA", label: "PISCINA (CATALEYA)", alumno: "CATALEYA", bloqueo: true, duracion: 45, horaAgua: "10:30-11:00" },
        "ESTHER_JUEVES_09:45": { tipo: "PISCINA", label: "PISCINA (ITZIAR)", alumno: "ITZIAR", bloqueo: true, duracion: 45, horaAgua: "09:50-10:20" },
        "ESTHER_JUEVES_10:30": { tipo: "PISCINA", label: "PISCINA (CARMEN)", alumno: "CARMEN", bloqueo: true, duracion: 45, horaAgua: "10:30-11:00" }
    };

    const PISCINA_SEMANA_2 = {
        "NOELIA_LUNES_09:45": { tipo: "PISCINA", label: "PISCINA (CERNUDA)", alumno: "MARÍA CERNUDA", bloqueo: true, duracion: 45, horaAgua: "09:50-10:20" },
        "SANDRA_LUNES_09:45": { tipo: "PISCINA", label: "PISCINA (SILVIA)", alumno: "SILVIA BORRÁS", bloqueo: true, duracion: 45, horaAgua: "10:00-10:30" },
        "NOELIA_LUNES_10:30": { tipo: "PISCINA", label: "PISCINA (CARRASCOSA)", alumno: "EDUARDO CARRASCOSA", bloqueo: true, duracion: 45, horaAgua: "10:30-11:00" },
        "SANDRA_LUNES_10:30": { tipo: "PISCINA", label: "PISCINA (ALDA)", alumno: "ÁLVARO ALDA", bloqueo: true, duracion: 45, horaAgua: "10:40-11:05" },
        "BERTA_MARTES_09:45": { tipo: "PISCINA", label: "PISCINA (COCO)", alumno: "COCO", bloqueo: true, duracion: 45, horaAgua: "09:50-10:20" },
        "BERTA_MARTES_10:30": { tipo: "PISCINA", label: "PISCINA (JULIA)", alumno: "JULIA", bloqueo: true, duracion: 45, horaAgua: "10:30-11:00" },
        "VIOLETA_MIÉRCOLES_09:45": { tipo: "PISCINA", label: "PISCINA (GIL)", alumno: "CARLOS GIL", bloqueo: true, duracion: 45, horaAgua: "09:50-10:20" },
        "VIOLETA_MIÉRCOLES_10:30": { tipo: "PISCINA", label: "PISCINA (TONI)", alumno: "TONI", bloqueo: true, duracion: 45, horaAgua: "10:30-11:00" },
        "ESTHER_JUEVES_09:45": { tipo: "PISCINA", label: "PISCINA (IRENE)", alumno: "IRENE", bloqueo: true, duracion: 45, horaAgua: "09:50-10:20" },
        "ESTHER_JUEVES_10:30": { tipo: "PISCINA", label: "PISCINA (BELÉN)", alumno: "BELÉN", bloqueo: true, duracion: 45, horaAgua: "10:30-11:00" }
    };

    function timeToMin(timeStr) {
        if (!timeStr) return 0;
        const parts = timeStr.toString().split(':');
        const h = parseInt(parts[0], 10) || 0;
        const m = parseInt(parts[1], 10) || 0;
        return h * 60 + m;
    }

    function minToTime(mins) {
        const h = Math.floor(mins / 60).toString().padStart(2, '0');
        const m = (mins % 60).toString().padStart(2, '0');
        return `${h}:${m}`;
    }

    return {
        FISIOTERAPEUTAS_INICIALES,
        DIAS,
        HORARIOS_15MIN,
        CATALOGO_ALUMNOS_INICIAL,
        HORARIOS_OTRAS_DISCIPLINAS,
        ESTRUCTURA_INAMOVIBLE,
        DETALLE_PISCINA_HORARIOS,
        PISCINA_SEMANA_1,
        PISCINA_SEMANA_2,
        timeToMin,
        minToTime
    };
})();
