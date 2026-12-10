/* Generado por astro-src/build.js a partir de las pantallas del lienzo. No editar a mano. */
window.ASTRO_BOARDS = {};
ASTRO_BOARDS["hoy"] = (function () {
class Component extends DCLogic {
  static makeAstroEngine() { return makeAstro(); }

  art(t) { return /^(Sol|Nodo|Vértex)\b/.test(t) ? 'el ' + t : /^(Luna|Parte)\b/.test(t) ? 'la ' + t : t; }
  Art(t) { const s = this.art(t); return s.charAt(0).toUpperCase() + s.slice(1); }

  astro() {
    if (!this._astro) this._astro = Component.makeAstroEngine();
    return this._astro;
  }

  constructor(props) {
    super(props);
    const astro = this.astro();
    // En la app el cielo es el de ahora, en la zona horaria de quien la abre:
    // la línea de tiempo va de 30 días atrás a 90 días adelante (2880 horas).
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Bogota';
    const now = new Date();
    const local = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
      timeZone, year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(now).filter(part => part.type !== 'literal').map(part => [part.type, Number(part.value)]));
    const day = offset => {
      const date = new Date(Date.UTC(local.year, local.month - 1, local.day + offset));
      return { y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate(), tz: timeZone };
    };
    this._hour = 3600000;
    this._start = astro.localToUTC(day(-30));
    this._end = astro.localToUTC(day(90));
    this._today = this.hoursAt(now);
    this._limit = this.hoursAt(this._end);
    this._months = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
    this._calendar = new Intl.DateTimeFormat('es', {
      timeZone, weekday: 'long', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    });
    this._dateText = new Intl.DateTimeFormat('es', {
      timeZone, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    });
    this._shortDate = new Intl.DateTimeFormat('es', { timeZone, month: 'numeric', day: 'numeric' });
    // Todos los puntos que se pueden elegir, como en Carta y Vínculos (la selección es la misma).
    this._bodies = Object.fromEntries(astro.POINTS.map(point => [point.id, point]));
    this._classic = new Set(astro.BODIES.map(body => body.id));
    this._planetIds = new Set(astro.POINTS.filter(point => point.group === 'planetas').map(point => point.id));
    // Puntos que dependen del lugar y la hora de una carta: el cielo de hoy no los tiene.
    this._timeBound = new Set(['fortune', 'misfortune', 'vertex']);
    this._shortNames = { node: 'Nodo norte', fortune: 'Fortuna', misfortune: 'Infortunio' };
    this._feminine = new Set(['moon', 'venus', 'lilith', 'fortune', 'misfortune', 'ceres', 'pallas', 'juno', 'vesta', 'psyche', 'chariklo', 'eris']);
    this._aspectNames = Object.fromEntries(astro.ASPECTS.map(aspect => [aspect.id, aspect.name]));
    this._aspectIcons = {
      conjunction: 'M8.8 8.8 12 5.6M9.4 10a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z',
      sextile: 'M7 1.5v11M2.2 4.25l9.6 5.5m0-5.5-9.6 5.5',
      square: 'M2.6 2.6h8.8v8.8H2.6Z',
      trine: 'M7 2l5 9H2Z',
      quincunx: 'M2 7h10M7 7V3M7 7l-4 4m4-4 4 4',
      opposition: 'M5.2 9 9 5.2M5.6 10.4a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm6.8-6.8a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z'
    };
    this._planetFunction = {
      sun: 'tu identidad y lo que te da energía',
      moon: 'tus emociones y lo que necesitas para sentirte a salvo',
      mercury: 'tu forma de pensar y de comunicar',
      venus: 'cómo amas, qué disfrutas y qué valoras',
      mars: 'cómo deseas, actúas y te defiendes',
      jupiter: 'dónde creces y confías',
      saturn: 'dónde maduras a fuerza de esfuerzo y límites',
      uranus: 'dónde buscas libertad y cambios bruscos',
      neptune: 'dónde sueñas, te inspiras o te confundes',
      pluto: 'dónde vives transformaciones profundas',
      node: 'hacia dónde te empuja el crecimiento',
      southnode: 'lo que ya sabes hacer y tiendes a repetir por costumbre',
      lilith: 'lo que no se deja domesticar: tu deseo propio y lo que aprendiste a callar',
      fortune: 'dónde el bienestar te llega con más facilidad',
      misfortune: 'dónde las cosas se traban y te piden paciencia',
      vertex: 'los encuentros que parecen cosa del destino',
      ceres: 'cómo cuidas, nutres y te dejas cuidar',
      pallas: 'tu inteligencia práctica y tu forma de resolver',
      juno: 'lo que buscas en un compromiso de pareja',
      vesta: 'aquello a lo que te entregas con devoción',
      psyche: 'tu sensibilidad para conectar de alma a alma',
      eros: 'tu deseo y lo que te apasiona',
      icarus: 'tus ganas de ir más allá y el riesgo de pasarte',
      chiron: 'tu herida más honda y el don de acompañar a otros a sanar',
      pholus: 'lo pequeño que desata cambios grandes',
      nessus: 'los excesos y abusos heredados que te toca cortar',
      chariklo: 'cómo cuidas los límites y el espacio de los demás',
      eris: 'lo que reclama su lugar aunque despierte discordia'
    };
    this._signStyle = [
      'de forma directa, impulsiva y valiente',
      'con calma, constancia y sensualidad',
      'con curiosidad, rapidez y ganas de conversar',
      'con sensibilidad, memoria y ganas de cuidar',
      'con calidez, orgullo y ganas de brillar',
      'con detalle, método y espíritu de servicio',
      'buscando equilibrio, belleza y acuerdos',
      'con intensidad, profundidad y control',
      'con entusiasmo, humor y sed de sentido',
      'con ambición, paciencia y responsabilidad',
      'con originalidad, distancia y sentido de grupo',
      'con empatía, imaginación y entrega'
    ];
    this._geometry = this.wheelGeometry(astro.SIGNS);
    this._angles = {};
    this._timer = null;
    this.state = { t: this._today, sel: 'sun', playing: false, speed: 24 };
  }

  store() {
    return typeof window !== 'undefined' && window.AstroStore ? window.AstroStore : null;
  }

  // Los puntos elegidos se comparten con Carta y Vínculos (se guardan en «puntos»): lo que cambias aquí se ve allá.
  pointPrefs() {
    const astro = this.astro();
    const store = this.store();
    const saved = (store && store.get('puntos')) || this.state.puntos;
    // Por defecto, los diez planetas y el nodo norte, como antes de poder elegir.
    const prefs = { points: astro.BODIES.map(body => body.id), nodeType: 'mean', lilithType: 'mean', partsMode: 'same' };
    if (!saved || typeof saved !== 'object') return prefs;
    if (Array.isArray(saved.points)) {
      const wanted = new Set(saved.points);
      prefs.points = astro.POINTS.filter(point => wanted.has(point.id)).map(point => point.id);
    }
    if (saved.node === 'mean' || saved.node === 'true') prefs.nodeType = saved.node;
    if (saved.lilith === 'mean' || saved.lilith === 'true') prefs.lilithType = saved.lilith;
    if (saved.parts === 'same' || saved.parts === 'reverse') prefs.partsMode = saved.parts;
    return prefs;
  }

  setPoints(patch) {
    const next = { ...this.pointPrefs(), ...patch };
    const saved = { points: next.points, node: next.nodeType, lilith: next.lilithType, parts: next.partsMode };
    const store = this.store();
    if (store) store.set('puntos', saved);
    this.setState({ puntos: saved });
  }

  hoursAt(date) {
    return (date - this._start) / this._hour;
  }

  dateAt(t) {
    return new Date(this._start.getTime() + t * this._hour);
  }

  timeline() {
    if (this._timeline) return this._timeline;

    const astro = this.astro();
    const days = this._limit / 24;
    const dayLeft = day => day * 100 / days;
    const phaseMarkers = {};
    const laneEnds = [-Infinity, -Infinity, -Infinity];
    const marks = [];
    const events = astro.findEvents(this._start, this._end).map(event => {
      const t = this.hoursAt(event.date);
      const day = Math.min(days - 1, Math.floor(t / 24));
      const parts = this._shortDate.formatToParts(event.date);
      const dayNumber = parts.find(part => part.type === 'day').value;
      const monthNumber = parts.find(part => part.type === 'month').value;
      const shortDate = dayNumber + ' ' + this._months[Number(monthNumber) - 1].toLowerCase();
      const { type, text } = event;

      if (type === 'newmoon' || type === 'fullmoon') {
        phaseMarkers[day] = type;
      }

      if (type === 'ingress' || type === 'station' || type === 'eclipse') {
        const center = day + .5;
        // At 10.2 px per day, 2.4 days of clearance keeps 23 px buttons apart.
        const lane = laneEnds.findIndex(end => center - end >= 2.4);
        laneEnds[lane] = center;
        marks.push({
          t, glyph: this._bodies[event.body].glyph,
          detail: event.dir || astro.SIGNS[event.sign].glyph,
          markClass: event.dir ? '' : 'glyph',
          left: dayLeft(center), top: lane * 14,
          bg: type === 'eclipse' ? '#E5937F' : 'transparent',
          title: shortDate + ' · ' + text
        });
      }
      return { t, text, shortDate };
    });

    const months = [];
    const bars = Array.from({ length: days }, (_, day) => {
      const noon = this.dateAt(day * 24 + 12);
      const parts = this._shortDate.formatToParts(noon);
      if (parts.find(part => part.type === 'day').value === '1') {
        const monthNumber = Number(parts.find(part => part.type === 'month').value);
        months.push({ left: dayLeft(day), label: this._months[monthNumber - 1] });
      }
      const full = phaseMarkers[day] === 'fullmoon';
      return {
        height: (6 + 64 * astro.moonPhase(noon).illum).toFixed(2),
        hasMarker: Boolean(phaseMarkers[day]),
        radius: full ? '50%' : '0',
        color: full ? '#F8E6EE' : '#E5937F'
      };
    });

    this._timeline = { events, marks, months, dayGroups: [bars.slice(0, 60), bars.slice(60)] };
    return this._timeline;
  }

  relativeDate(t) {
    const difference = t - this._today;
    if (difference === 0) return 'Hoy';
    const hours = Math.abs(difference);
    let duration;
    if (hours >= 24) {
      const days = Math.floor(hours / 24);
      duration = days + (days === 1 ? ' día' : ' días');
    } else if (hours >= 1) {
      const wholeHours = Math.floor(hours);
      duration = wholeHours + (wholeHours === 1 ? ' hora' : ' horas');
    } else {
      const minutes = Math.max(1, Math.floor(hours * 60));
      duration = minutes + (minutes === 1 ? ' minuto' : ' minutos');
    }
    return (difference > 0 ? 'Dentro de ' : 'Hace ') + duration;
  }

  dateValues(instant, t) {
    const parts = Object.fromEntries(this._calendar.formatToParts(instant).map(part => [part.type, part.value]));
    return {
      headline: parts.day + ' ' + this._months[Number(parts.month) - 1],
      weekday: parts.weekday,
      year: parts.year,
      clock: parts.hour + ':' + parts.minute,
      relative: this.relativeDate(t),
      accessible: this._dateText.format(instant),
      iso: instant.toISOString()
    };
  }

  setTime(t) {
    if (Number.isFinite(t)) this.setState({ t: Math.max(0, Math.min(this._limit, t)) });
  }

  togglePlay() {
    if (this._timer !== null) {
      this.clearPlayback();
      this.setState({ playing: false });
      return;
    }
    this.setState({ playing: true });
    this._timer = setInterval(() => {
      this.setState(({ t, speed }) => {
        const next = t + speed;
        return { t: next > this._limit ? 0 : next };
      });
    }, 90);
  }

  clearPlayback() {
    if (this._timer !== null) {
      clearInterval(this._timer);
      this._timer = null;
    }
  }

  componentDidMount() {
    this.timeline();
    this.forceUpdate();
  }

  componentWillUnmount() {
    this.clearPlayback();
  }

  point(angle, radius) {
    const a = angle * Math.PI / 180;
    return { x: 310 - radius * Math.cos(a), y: 310 + radius * Math.sin(a) };
  }

  svgPoint({ x, y }) {
    return x.toFixed(2) + ' ' + y.toFixed(2);
  }

  wheelGeometry(signs) {
    const sectors = { fuego: '', tierra: '', aire: '', agua: '' };
    const labels = signs.map(sign => {
      const start = sign.i * 30;
      const end = start + 30;
      sectors[sign.element] += 'M' + this.svgPoint(this.point(start, 309.5)) +
        'A309.5 309.5 0 0 0 ' + this.svgPoint(this.point(end, 309.5)) +
        'L' + this.svgPoint(this.point(end, 273)) +
        'A273 273 0 0 1 ' + this.svgPoint(this.point(start, 273)) + 'Z';
      return { ...this.point(start + 15, 291), glyph: sign.glyph };
    });
    let ticks = '';
    for (let a = 0; a < 360; a += 5) {
      ticks += 'M' + this.svgPoint(this.point(a, 273)) + 'L' +
        this.svgPoint(this.point(a, a % 10 === 0 ? 265 : 269));
    }
    return {
      wheel: { fire: sectors.fuego, earth: sectors.tierra, air: sectors.aire, water: sectors.agua, ticks },
      signs: labels
    };
  }

  // Reparte los discos alrededor de la rueda: cada grupo de discos que se pisan se abre en abanico alrededor
  // de su grado medio (el mismo reparto de Vínculos). widthOf: cuántos grados ocupa cada disco.
  fan(list, widthOf) {
    if (!list.length) return {};
    const ordered = list.slice().sort((a, b) => a.lon - b.lon);
    let widest = -1;
    let first = 0;
    // El círculo se abre por el hueco más grande, para que un grupo pueda cruzar 0° Aries.
    ordered.forEach((body, i) => {
      const next = ordered[(i + 1) % ordered.length];
      const gap = next.lon - body.lon + (i === ordered.length - 1 ? 360 : 0);
      if (gap > widest) {
        widest = gap;
        first = (i + 1) % ordered.length;
      }
    });
    const makeGroup = (bodies, sum) => {
      const steps = [0];
      for (let i = 1; i < bodies.length; i++) steps.push(steps[i - 1] + (widthOf(bodies[i - 1]) + widthOf(bodies[i])) / 2);
      const middle = steps.reduce((total, step) => total + step, 0) / steps.length;
      const center = sum / bodies.length;
      const offsets = steps.map(step => step - middle);
      return { bodies, sum, offsets, first: center + offsets[0], last: center + offsets[offsets.length - 1] };
    };
    const room = (left, right) => (widthOf(left.bodies[left.bodies.length - 1]) + widthOf(right.bodies[0])) / 2;
    const groups = [];
    for (let offset = 0; offset < ordered.length; offset++) {
      const index = first + offset;
      const body = ordered[index % ordered.length];
      let group = makeGroup([body], body.lon + (index >= ordered.length ? 360 : 0));
      while (groups.length) {
        const left = groups[groups.length - 1];
        if (group.first - left.last >= room(left, group)) break;
        groups.pop();
        group = makeGroup(left.bodies.concat(group.bodies), left.sum + group.sum);
      }
      groups.push(group);
    }
    // Si el último grupo choca con el primero por el otro lado del círculo, también se juntan.
    while (groups.length > 1) {
      const last = groups[groups.length - 1];
      if (groups[0].first + 360 - last.last >= room(last, groups[0])) break;
      groups.pop();
      let merged = makeGroup(last.bodies.concat(groups[0].bodies), last.sum - 360 * last.bodies.length + groups[0].sum);
      while (groups.length > 1 && groups[1].first - merged.last < room(merged, groups[1])) {
        merged = makeGroup(merged.bodies.concat(groups[1].bodies), merged.sum + groups[1].sum);
        groups.splice(1, 1);
      }
      groups[0] = merged;
    }
    const fanned = {};
    for (const group of groups) {
      const center = group.sum / group.bodies.length;
      group.bodies.forEach((body, i) => { fanned[body.id] = center + group.offsets[i]; });
    }
    return fanned;
  }

  phone() {
    return Boolean(this.props && this.props.layout === 'phone');
  }

  // Radio de los discos (en la medida de la rueda, 620): chicos, para que casi ninguno tenga que correrse de su
  // grado, y los puntos más chicos que los planetas. En el móvil la rueda se ve más chica: sus discos son mayores.
  discRadius(id) {
    const planet = !id || this._planetIds.has(id);
    if (this.phone()) return planet ? 16 : 12.5;
    return planet ? 13 : 10;
  }

  // Los planetas son discos de color, como en Vínculos. Su grado exacto se marca con un punto en el círculo
  // de los aspectos; si el disco tuvo que correrse para no pisar a otro, una línea fina los une.
  wheelPositions(positions, active) {
    const astro = this.astro();
    const phone = this.phone();
    const track = 225;
    const widthOf = body => 2 * Math.asin((this.discRadius(body.id) + 2.5) / track) * 180 / Math.PI;
    const angles = this.fan(positions, widthOf);
    let leaders = '';
    let dots = '';
    const planets = positions.map(position => {
      const { id, lon, retro } = position;
      const point = this._bodies[id];
      const planet = this._planetIds.has(id);
      const radius = this.discRadius(id);
      const size = 2 * radius;
      // Lo que se puede tocar es un poco más grande que el disco.
      const hit = size + (phone ? 12 : 6);
      const fanned = angles[id];
      const last = this._angles[id];
      const angle = last === undefined ? astro.norm(fanned) : last + astro.delta(fanned, last);
      this._angles[id] = angle;
      const picked = active === id;
      if (Math.abs(astro.delta(fanned, lon)) > .5) {
        leaders += 'M' + this.svgPoint(this.point(fanned, track - radius - 1.5)) + 'L' + this.svgPoint(this.point(lon, 169));
      }
      dots += this.dotPath(this.point(lon, 169), planet ? 3.6 : 2.6);
      const glyph = Boolean(point.glyph);
      return {
        key: id,
        glyph: point.glyph || point.short,
        markClass: glyph ? 'glyph' : 'abbr',
        font: glyph ? (planet ? (phone ? 20 : 16) : (phone ? 15.5 : 12.5)) : (phone ? 12.5 : 9.5),
        chipFont: glyph ? '19px' : '10px',
        size, hit, left: 310 - track - hit / 2, top: 310 - hit / 2,
        arm: -angle, counter: angle,
        layer: picked ? 3 : planet ? 2 : 1,
        aria: point.name + ', ' + astro.fmt(lon).text + (retro ? (this._feminine.has(id) ? ', retrógrada' : ', retrógrado') : ''),
        pressed: String(picked),
        pick: () => this.setState({ sel: id })
      };
    });
    return { planets, leaders, dots };
  }

  dotPath({ x, y }, r) {
    return 'M' + (x - r).toFixed(2) + ' ' + y.toFixed(2) + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0';
  }

  aspectPaths(aspects, positions, active) {
    const dim = { opposition: '', square: '', trine: '', sextile: '', quincunx: '' };
    const lit = { ...dim };
    const endpoints = {};
    for (const { a, b, type } of aspects) {
      if (type === 'conjunction' || a === 'node' || b === 'node') continue;
      const touches = a === active || b === active;
      // Los asteroides y los centauros solo dibujan sus aspectos cuando están elegidos: si no, la rueda se llena de líneas.
      if (!touches && (!this._classic.has(a) || !this._classic.has(b))) continue;
      if (!endpoints[a]) endpoints[a] = this.svgPoint(this.point(positions[a].lon, 169));
      if (!endpoints[b]) endpoints[b] = this.svgPoint(this.point(positions[b].lon, 169));
      const paths = touches ? lit : dim;
      paths[type] += 'M' + endpoints[a] + 'L' + endpoints[b];
    }
    return { dim, lit };
  }

  selectValues(position, aspects) {
    const phone = this.phone();
    if (!position) {
      return {
        selected: {
          glyph: '', markClass: 'glyph', markSize: '0', retro: false, retroNote: '',
          title: 'Sin puntos a la vista', degree: '',
          interpretation: 'Elige qué puntos ver en «Puntos del cielo».'
        },
        selectedAspects: [], withoutAspects: false
      };
    }
    const { id, lon, sign, retro } = position;
    const astro = this.astro();
    const body = this._bodies[id];
    const signName = astro.SIGNS[sign].name;
    const selected = {
      glyph: body.glyph || body.short, retro,
      markClass: body.glyph ? 'glyph' : 'abbr',
      markSize: body.glyph ? (phone ? '48px' : '56px') : (phone ? '30px' : '36px'),
      retroNote: retro ? (this._feminine.has(id) ? ' Va retrógrada' : ' Va retrógrado') + ': buen momento para revisar más que para empezar.' : '',
      title: body.name + ' en ' + signName,
      degree: astro.fmt(lon).short,
      interpretation: this.Art(body.name) + ' habla de ' + this._planetFunction[id] +
        '. En ' + signName + ' se expresa ' + this._signStyle[sign] + '.'
    };
    const selectedAspects = aspects.filter(({ a, b }) => a === id || b === id).slice(0, 4)
      .map(({ a, b, type, orb }) => {
        const other = a === id ? b : a;
        const minutes = Math.round(orb * 60);
        return {
          icon: this._aspectIcons[type],
          label: this._aspectNames[type] + ' con ' + this.art(this._bodies[other].name),
          orb: Math.floor(minutes / 60) + '°' + String(minutes % 60).padStart(2, '0') + '′',
          pick: () => this.setState({ sel: other })
        };
      });
    return { selected, selectedAspects, withoutAspects: selectedAspects.length === 0 };
  }

  moonValues(instant) {
    const { elong, illum, name, waxing } = this.astro().moonPhase(instant);
    const cos = Math.cos(elong * Math.PI / 180);
    const light = '#F8E6EE';
    const dark = '#2A1520';
    const prefix = name.startsWith('Cuarto ') ? 'Luna en ' : 'Luna ';
    const caption = name.startsWith('Luna ') ? name : prefix + name.toLowerCase();
    return {
      left: waxing ? dark : light,
      right: waxing ? light : dark,
      ellipse: cos < 0 ? light : dark,
      width: 90 * Math.abs(cos),
      caption: caption + ' · ' + Math.round(100 * illum) + ' %'
    };
  }

  // El mismo panel de Carta y Vínculos: qué puntos se ven y cómo se calculan los nodos y Lilith.
  pointsPanel(prefs, missing) {
    const astro = this.astro();
    const shown = new Set(prefs.points);
    const inOrder = ids => astro.POINTS.filter(point => ids.has(point.id)).map(point => point.id);
    const groups = astro.POINT_GROUPS.map(group => {
      const members = astro.POINTS.filter(point => point.group === group.id);
      const all = members.every(point => shown.has(point.id));
      return {
        key: group.id,
        name: group.name,
        toggleLabel: all ? 'Ninguno' : 'Todos',
        toggleAria: (all ? 'Quitar todos los de ' : 'Mostrar todos los de ') + group.name.toLowerCase(),
        toggle: () => {
          const next = new Set(shown);
          members.forEach(point => (all ? next.delete(point.id) : next.add(point.id)));
          this.setPoints({ points: inOrder(next) });
        },
        items: members.map(point => {
          const on = shown.has(point.id);
          return {
            key: point.id,
            name: this._shortNames[point.id] || point.name,
            mark: point.glyph || point.short,
            markClass: point.glyph ? 'glyph' : 'abbr',
            markSize: point.glyph ? '14px' : '8.5px',
            checked: String(on),
            box: on ? '#4B2D42' : 'transparent',
            check: on ? '1' : '0',
            // La Fortuna, el Infortunio y el Vértex quedan elegidos para Carta y Vínculos, pero aquí no se dibujan.
            dim: on && this._timeBound.has(point.id) ? '.5' : '1',
            pick: () => {
              const next = new Set(shown);
              if (on) next.delete(point.id);
              else next.add(point.id);
              this.setPoints({ points: inOrder(next) });
            }
          };
        })
      };
    });
    const option = (key, label, field, choices) => ({
      key, label,
      choices: choices.map(([value, text]) => {
        const on = prefs[field] === value;
        return {
          key: value, label: text, pressed: String(on), className: on ? '' : 'c-chip',
          bg: on ? '#4B2D42' : 'transparent', fg: on ? '#A9C8D8' : '#4B2D42',
          pick: () => this.setPoints({ [field]: value })
        };
      })
    });
    const notes = ['Es la misma selección de Carta y Vínculos.'];
    if (prefs.points.some(id => this._timeBound.has(id))) {
      notes.push('Las partes y el Vértex dependen del lugar y la hora de una carta: aquí no se dibujan.');
    }
    notes.push(missing
      ? 'Para esta fecha no hay datos de asteroides ni centauros: se calculan de 1900 a 2099.'
      : 'Asteroides y centauros: datos de la NASA, de 1900 a 2099.');
    return {
      groups,
      options: [
        option('node', 'Nodos', 'nodeType', [['mean', 'Medio'], ['true', 'Verdadero']]),
        option('lilith', 'Lilith', 'lilithType', [['mean', 'Media'], ['true', 'Verdadera']])
      ],
      count: shown.size + ' de ' + astro.POINTS.length,
      note: notes.join(' ')
    };
  }

  renderVals() {
    const { t, playing, speed } = this.state;
    const instant = this.dateAt(t);
    const astro = this.astro();
    const { events, marks, months, dayGroups } = this._timeline || {
      events: [], marks: [], months: [], dayGroups: []
    };
    // Los puntos elegidos (en Carta, en Vínculos o aquí), menos los que dependen del lugar y la hora de una carta.
    const prefs = this.pointPrefs();
    const ids = prefs.points.filter(id => !this._timeBound.has(id));
    const positions = astro.positions(instant, { ids, node: prefs.nodeType, lilith: prefs.lilithType });
    const bodies = ids.filter(id => positions[id]).map(id => positions[id]);
    const missing = ids.some(id => !positions[id]);
    const aspects = astro.aspects(bodies);
    // Si el punto elegido dejó de verse, se pasa al primero que se vea.
    const sel = positions[this.state.sel] ? this.state.sel : bodies.length ? bodies[0].id : null;
    const pickEvent = event => ({ ...event, pick: () => this.setTime(event.t) });
    const upcoming = events.filter(event => event.t > t).slice(0, 4).map(pickEvent);
    const scrub = event => this.setTime(Number(event.target.value));
    // En el móvil, los botones de los puntos bajo la rueda: hasta diez por fila, en filas parejas.
    const rows = Math.max(1, Math.ceil(bodies.length / (bodies.length > 11 ? 10 : 11)));

    return {
      ...this._geometry,
      ...this.wheelPositions(bodies, sel),
      ...this.aspectPaths(aspects, positions, sel),
      ...this.selectValues(sel ? positions[sel] : null, aspects),
      chipColumns: Math.max(1, Math.ceil(bodies.length / rows)),
      showChips: bodies.length > 0,
      pointsPanel: this.pointsPanel(prefs, missing),
      date: this.dateValues(instant, t),
      moon: this.moonValues(instant),
      motion: playing ? '0.12s linear' : '0.6s cubic-bezier(.2,.8,.2,1)',
      previousDay: () => this.setTime(this.state.t - 24),
      resetDate: () => this.setTime(this._today),
      nextDay: () => this.setTime(this.state.t + 24),
      togglePlay: () => this.togglePlay(),
      play: {
        label: playing ? 'Pausar' : 'Reproducir',
        pressed: String(playing),
        icon: playing ? 'M4.5 3v8M9.5 3v8' : 'M4 2.5 11 7l-7 4.5Z'
      },
      speeds: [[1, '1 h'], [6, '6 h'], [24, '1 día']].map(([hours, label]) => ({
        label,
        className: speed === hours ? '' : 'c-chip',
        pressed: String(speed === hours),
        bg: speed === hours ? '#4B2D42' : 'transparent',
        fg: speed === hours ? '#A9C8D8' : '#4B2D42',
        pick: () => this.setState({ speed: hours })
      })),
      upcoming, withoutUpcoming: Boolean(this._timeline) && upcoming.length === 0,
      marks: marks.map(pickEvent),
      months, dayGroups,
      todayLeft: this._today * 100 / this._limit,
      cursorLeft: t * 100 / this._limit,
      rangeValue: Math.round(t),
      scrub
    };
  }
}
return Object.assign({"id":"hoy","bg":"#A9C8D8","ink":"#4B2D42","layouts":[{"w":1280,"h":896,"mobile":false,"css":":host{all:initial;display:block;-webkit-font-smoothing:antialiased}\n.ab-root{background:none!important}.ab-root>.grain{display:none!important}\n:host{margin:0;background:#A9C8D8}\na{color:#4B2D42}\na:hover{color:#7E3D4B}\n.grain{position:absolute;inset:0;pointer-events:none;background-image:url(img/grain.svg);mix-blend-mode:overlay;opacity:.55}\n.glyph{font-family:'Noto Sans Symbols','Apple Symbols','Segoe UI Symbol',sans-serif;font-variant-emoji:text;font-weight:700;line-height:1;font-style:normal}\n.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.c-chip,.c-row{transition:background-color .2s,color .2s}\n.c-chip:hover,.c-row:hover{background-color:rgba(75,45,66,.12)!important}\n.c-play:hover{background-color:#7E3D4B!important}\n.c-mark:hover,.c-mark:focus-visible{background-color:#F8E6EE!important}\n:focus-visible{outline:2px solid #4B2D42;outline-offset:3px}\n.c-planet:focus-visible{outline-color:#F8E6EE}\n.c-planet:hover .dot{outline:2px solid #F8E6EE;outline-offset:1px}\n.c-planet[aria-pressed=\"true\"] .dot{box-shadow:0 0 0 2px #4B2D42,0 0 0 4px #F8E6EE}\n.c-bars:focus-within{outline:2px solid #4B2D42;outline-offset:3px}\n.abbr{font-family:'Inter Tight',system-ui,sans-serif;font-weight:700;line-height:1;letter-spacing:-.02em;font-style:normal}\n.c-sum{list-style:none;transition:background-color .2s}\n.c-sum::-webkit-details-marker{display:none}\n.c-sum:hover{background-color:rgba(75,45,66,.08)}\n.chev{transition:transform .25s cubic-bezier(.2,.8,.2,1)}\ndetails[open] .chev{transform:rotate(180deg)}\n.c-check:hover>span:first-child{background-color:rgba(75,45,66,.18)}\n.c-check[aria-checked=\"true\"]:hover>span:first-child{background-color:#4B2D42;filter:brightness(1.25)}\n.c-link{padding:2px 0;border:0;background:transparent;color:#4B2D42;font:11px/1.25 'Space Mono',monospace;text-decoration:underline;text-underline-offset:2px;cursor:pointer}\n.c-link:hover{text-decoration-thickness:2px}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}\n}\n","tpl":[{"e":"div","a":[["class","ab-root"],["style","position:relative;width:1280px;min-height:896px;overflow:clip;box-sizing:border-box;padding-bottom:22px;background:#A9C8D8;color:#4B2D42;font-family:'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"div","a":[["class","grain"]],"c":[]},"\n",{"e":"main","a":[["style","position:relative;margin:0 28px"]],"c":["\n",{"e":"h1","a":[["class","vh"]],"c":["Hoy: el cielo"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:140px 660px 400px;column-gap:12px;height:662px"]],"c":["\n",{"e":"div","a":[["aria-hidden","true"],["style","display:flex;align-items:center;justify-content:center;min-width:0"]],"c":["\n",{"e":"span","a":[["style","writing-mode:vertical-rl;transform:rotate(180deg);font-family:'Big Shoulders Display',sans-serif;font-weight:900;font-size:230px;line-height:.78;color:#4B2D42;white-space:nowrap"]],"c":["CIELO"]},"\n"]},"\n",{"e":"section","a":[["aria-label","Rueda del cielo"],["style","display:grid;place-items:center"]],"c":["\n",{"e":"div","a":[["style","position:relative;width:620px;height:620px;border-radius:50%;background:#4B2D42"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","620"],["height","620"],["viewBox","0 0 620 620"],["style","position:absolute;inset:0;pointer-events:none"]],"c":["\n",{"e":"g","a":[["stroke","#4B2D42"],["stroke-width","1"]],"c":["\n",{"e":"path","a":[["fill","#E5937F"],["d",{"w":"wheel.fire"}]],"c":[]},"\n",{"e":"path","a":[["fill","#C2D1A9"],["d",{"w":"wheel.earth"}]],"c":[]},"\n",{"e":"path","a":[["fill","#F2DC8F"],["d",{"w":"wheel.air"}]],"c":[]},"\n",{"e":"path","a":[["fill","#A9C8D8"],["d",{"w":"wheel.water"}]],"c":[]},"\n"]},"\n",{"e":"path","a":[["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".45"],["stroke-width","1"],["d",{"w":"wheel.ticks"}]],"c":[]},"\n",{"e":"circle","a":[["cx","310"],["cy","310"],["r","169"],["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".3"],["stroke-width","1"]],"c":[]},"\n",{"e":"g","a":[["fill","none"],["opacity",".12"]],"c":["\n",{"e":"path","a":[["stroke","#E5937F"],["stroke-width","2"],["d",{"w":"dim.opposition"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#E5937F"],["stroke-width","1.6"],["stroke-dasharray","6 5"],["d",{"w":"dim.square"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#A9C8D8"],["stroke-width","1.6"],["d",{"w":"dim.trine"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#C2D1A9"],["stroke-width","1.4"],["stroke-dasharray","4 4"],["d",{"w":"dim.sextile"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#F1C6DA"],["stroke-width","1.2"],["stroke-dasharray","1 4"],["stroke-linecap","round"],["d",{"w":"dim.quincunx"}]],"c":[]},"\n"]},"\n",{"e":"g","a":[["fill","none"]],"c":["\n",{"e":"path","a":[["stroke","#E5937F"],["stroke-width","2"],["d",{"w":"lit.opposition"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#E5937F"],["stroke-width","1.6"],["stroke-dasharray","6 5"],["d",{"w":"lit.square"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#A9C8D8"],["stroke-width","1.6"],["d",{"w":"lit.trine"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#C2D1A9"],["stroke-width","1.4"],["stroke-dasharray","4 4"],["d",{"w":"lit.sextile"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#F1C6DA"],["stroke-width","1.2"],["stroke-dasharray","1 4"],["stroke-linecap","round"],["d",{"w":"lit.quincunx"}]],"c":[]},"\n"]},"\n",{"e":"path","a":[["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".5"],["stroke-width",".9"],["d",{"w":"leaders"}]],"c":[]},"\n",{"e":"path","a":[["fill","#F8E6EE"],["opacity",".95"],["d",{"w":"dots"}]],"c":[]},"\n"]},"\n",{"for":"signs","as":"sign","c":["\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style",{"p":["position:absolute;left:","sign.x","px;top:","sign.y","px;transform:translate(-50%,-50%);color:#2A1520;font-size:23px;pointer-events:none"]}]],"c":[{"t":["","sign.glyph",""]}]},"\n"]},"\n",{"e":"div","a":[["style","position:absolute;left:50%;top:50%;width:90px;height:90px;transform:translate(-50%,-50%);pointer-events:none"]],"c":["\n",{"e":"div","a":[["aria-hidden","true"],["style","position:absolute;inset:0;overflow:hidden;border-radius:50%;outline:1px solid rgba(248,230,238,.3)"]],"c":["\n",{"e":"span","a":[["style",{"p":["position:absolute;left:0;top:0;width:45px;height:90px;background:","moon.left",""]}]],"c":[]},"\n",{"e":"span","a":[["style",{"p":["position:absolute;right:0;top:0;width:45px;height:90px;background:","moon.right",""]}]],"c":[]},"\n",{"e":"span","a":[["style",{"p":["position:absolute;left:50%;top:0;width:","moon.width","px;height:90px;transform:translateX(-50%);border-radius:50%;background:","moon.ellipse",""]}]],"c":[]},"\n"]},"\n",{"e":"p","a":[["style","position:absolute;top:100%;left:50%;transform:translateX(-50%);margin:8px 0 0;padding:3px 6px;background:#4B2D42;color:#F8E6EE;white-space:nowrap;text-align:center;font:10px 'Space Mono',monospace;letter-spacing:.03em"]],"c":[{"t":["","moon.caption",""]}]},"\n"]},"\n",{"for":"planets","as":"planet","c":["\n",{"e":"div","a":[["key",{"w":"planet.key"}],["style",{"p":["position:absolute;inset:0;pointer-events:none;z-index:","planet.layer",";transform:rotate(","planet.arm","deg);transition:transform ","motion",""]}]],"c":["\n",{"e":"button","a":[["type","button"],["class","c-planet"],["aria-label",{"w":"planet.aria"}],["aria-pressed",{"w":"planet.pressed"}],["onClick",{"on":"click","w":"planet.pick"}],["style",{"p":["position:absolute;left:","planet.left","px;top:","planet.top","px;width:","planet.hit","px;height:","planet.hit","px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;pointer-events:auto"]}]],"c":["\n",{"e":"span","a":[["class","dot"],["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;width:","planet.size","px;height:","planet.size","px;border-radius:50%;background:#F8E6EE;color:#2A1520;transform:rotate(","planet.counter","deg);transition:transform ","motion",",box-shadow .2s"]}]],"c":[{"e":"span","a":[["class",{"w":"planet.markClass"}],["style",{"p":["font-size:","planet.font","px"]}]],"c":[{"t":["","planet.glyph",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-label","Fecha y lectura del cielo"],["style","display:flex;flex-direction:column;min-width:0;padding:27px 0 20px"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:flex-end;gap:15px"]],"c":["\n",{"e":"time","a":[["datetime",{"w":"date.iso"}],["style","white-space:nowrap;font:900 128px/.8 'Big Shoulders Display','Arial Narrow',sans-serif;letter-spacing:-.035em"]],"c":[{"t":["","date.headline",""]}]},"\n",{"e":"div","a":[["style","display:grid;gap:3px;min-width:0;padding:0 0 3px;font:12px/1.4 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase"]],"c":["\n",{"e":"span","a":[],"c":[{"t":["","date.weekday",""]}]},"\n",{"e":"span","a":[],"c":[{"t":["","date.year",""]}]},"\n",{"e":"span","a":[],"c":[{"t":["","date.clock"," hora local"]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:11px 0 15px;font-size:18px;line-height:1.2"]],"c":[{"t":["","date.relative",""]}]},"\n",{"e":"div","a":[["role","group"],["aria-label","Controles de fecha"],["style","display:flex;flex-wrap:wrap;align-items:center;gap:5px"]],"c":["\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"previousDay"}],["style","height:40px;padding:0 7px;border:1.5px solid #4B2D42;background:transparent;color:#4B2D42;cursor:pointer;white-space:nowrap;font:11px 'Space Mono',monospace"]],"c":["−1 día"]},"\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"resetDate"}],["style","height:40px;padding:0 7px;border:1.5px solid #4B2D42;background:transparent;color:#4B2D42;cursor:pointer;white-space:nowrap;font:11px 'Space Mono',monospace"]],"c":["Hoy"]},"\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"nextDay"}],["style","height:40px;padding:0 7px;border:1.5px solid #4B2D42;background:transparent;color:#4B2D42;cursor:pointer;white-space:nowrap;font:11px 'Space Mono',monospace"]],"c":["+1 día"]},"\n",{"e":"button","a":[["type","button"],["class","c-play"],["onClick",{"on":"click","w":"togglePlay"}],["aria-pressed",{"w":"play.pressed"}],["style","display:inline-flex;align-items:center;justify-content:center;gap:6px;width:102px;height:40px;padding:0 7px;border:1.5px solid #4B2D42;background:#4B2D42;color:#A9C8D8;cursor:pointer;font:600 13px 'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"play.icon"}]],"c":[]}]},{"t":["\n","play.label","\n"]}]},"\n",{"e":"div","a":[["role","group"],["aria-label","Velocidad"],["style","display:flex;gap:3px"]],"c":["\n",{"for":"speeds","as":"speed","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"speed.className"}],["onClick",{"on":"click","w":"speed.pick"}],["aria-pressed",{"w":"speed.pressed"}],["style",{"p":["height:40px;padding:0 6px;border:1.5px solid #4B2D42;background:","speed.bg",";color:","speed.fg",";cursor:pointer;white-space:nowrap;font:11px 'Space Mono',monospace"]}]],"c":[{"t":["","speed.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-label","Astro seleccionado"],["aria-live","polite"],["style","margin-top:21px;padding-top:14px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:center;gap:13px;min-height:56px"]],"c":["\n",{"e":"span","a":[["class",{"w":"selected.markClass"}],["aria-hidden","true"],["style",{"p":["font-size:","selected.markSize",""]}]],"c":[{"t":["","selected.glyph",""]}]},"\n",{"e":"div","a":[["style","display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px"]],"c":["\n",{"e":"h2","a":[["style","margin:0;font-size:30px;font-weight:400;line-height:.95;letter-spacing:-.045em"]],"c":[{"t":["","selected.title",""]}]},"\n",{"e":"span","a":[["style","white-space:nowrap;font:11px 'Space Mono',monospace;letter-spacing:.05em"]],"c":[{"t":["","selected.degree",""]}]},"\n",{"if":"selected.retro","c":["\n",{"e":"span","a":[["aria-label","Retrógrado"],["style","align-self:center;padding:2px 5px;background:#E5937F;color:#2A1520;font:11px 'Space Mono',monospace"]],"c":["R"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:8px 0 10px;font-size:16px;line-height:1.3;max-width:395px"]],"c":[{"t":["","selected.interpretation","","selected.retroNote",""]}]},"\n",{"e":"div","a":[["role","group"],["aria-label","Aspectos"],["style","display:grid"]],"c":["\n",{"for":"selectedAspects","as":"aspect","c":["\n",{"e":"button","a":[["type","button"],["class","c-row"],["onClick",{"on":"click","w":"aspect.pick"}],["style","display:grid;grid-template-columns:14px 1fr auto;align-items:center;gap:9px;min-height:23px;padding:0 0 0 2px;border:0;background:transparent;color:#4B2D42;cursor:pointer;text-align:left;font:500 14px 'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"aspect.icon"}]],"c":[]}]},"\n",{"e":"span","a":[],"c":[{"t":["","aspect.label",""]}]},{"e":"span","a":[["style","font:11px 'Space Mono',monospace"]],"c":[{"t":["","aspect.orb",""]}]},"\n"]},"\n"]},"\n",{"if":"withoutAspects","c":[{"e":"p","a":[["style","margin:0;font-size:14px;line-height:23px"]],"c":["Sin aspectos exactos hoy."]}]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-label","Lo que viene"],["style","margin-top:auto;padding-top:10px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"h2","a":[["style","margin:0 0 6px;font-size:23px;font-weight:400;line-height:.95;letter-spacing:-.04em"]],"c":["Lo que viene"]},"\n",{"e":"div","a":[["style","display:grid;min-height:104px"]],"c":["\n",{"for":"upcoming","as":"event","c":["\n",{"e":"button","a":[["type","button"],["class","c-row"],["onClick",{"on":"click","w":"event.pick"}],["style","display:grid;grid-template-columns:57px 1fr 14px;align-items:center;gap:6px;min-height:26px;padding:0;border:0;border-bottom:1px solid rgba(75,45,66,.3);background:transparent;color:#4B2D42;cursor:pointer;text-align:left;font:500 14px 'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"span","a":[["style","font:11px 'Space Mono',monospace;letter-spacing:.04em"]],"c":[{"t":["","event.shortDate",""]}]},{"e":"span","a":[],"c":[{"t":["","event.text",""]}]},"\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M2 7h9M7.5 3.5 11 7l-3.5 3.5"]],"c":[]}]},"\n"]},"\n"]},"\n",{"if":"withoutUpcoming","c":[{"e":"p","a":[["style","margin:2px 0 0;font-size:14px"]],"c":["Sin más eventos en esta línea de tiempo."]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-labelledby","cielo-fases"],["style","box-sizing:border-box;height:190px;margin-top:22px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:center;justify-content:space-between;height:34px"]],"c":["\n",{"e":"h2","a":[["id","cielo-fases"],["style","margin:0;font-size:18px;font-weight:500;line-height:1;letter-spacing:-.02em"]],"c":["Fases de la Luna"]},"\n",{"e":"span","a":[["style","font:11px 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase"]],"c":[{"t":["","date.accessible",""]}]},"\n"]},"\n",{"e":"div","a":[["aria-label","Eventos del cielo"],["style","position:relative;height:44px"]],"c":["\n",{"for":"marks","as":"event","c":["\n",{"e":"button","a":[["type","button"],["class","c-mark"],["onClick",{"on":"click","w":"event.pick"}],["title",{"w":"event.title"}],["aria-label",{"w":"event.title"}],["style",{"p":["position:absolute;left:","event.left","%;top:","event.top","px;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;gap:1px;width:23px;height:14px;padding:0;border:0;background:","event.bg",";color:#2A1520;cursor:pointer;font:10px/1 'Space Mono',monospace"]}]],"c":["\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"]],"c":[{"t":["","event.glyph",""]}]},{"e":"span","a":[["class",{"w":"event.markClass"}],["aria-hidden","true"]],"c":[{"t":["","event.detail",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["class","c-bars"],["style","position:relative;height:84px"]],"c":["\n",{"e":"div","a":[["aria-hidden","true"],["style","position:absolute;inset:0;display:flex;align-items:stretch;pointer-events:none"]],"c":["\n",{"for":"dayGroups","as":"days","c":["\n",{"for":"days","as":"day","c":["\n",{"e":"div","a":[["style","position:relative;flex:1 1 0;min-width:0"]],"c":["\n",{"e":"span","a":[["style",{"p":["position:absolute;left:50%;bottom:13px;width:64%;height:","day.height","px;transform:translateX(-50%);background:#4B2D42"]}]],"c":[]},"\n",{"if":"day.hasMarker","c":["\n",{"e":"span","a":[["style",{"p":["position:absolute;left:50%;bottom:2px;width:7px;height:7px;transform:translateX(-50%);border-radius:","day.radius",";background:","day.color",";outline:1px solid #4B2D42"]}]],"c":[]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","todayLeft","%;top:0;bottom:0;border-left:1px solid #4B2D42;pointer-events:none"]}]],"c":["\n",{"e":"span","a":[["style","position:absolute;top:1px;left:5px;padding:0 3px;background:#A9C8D8;color:#4B2D42;font:10px 'Space Mono',monospace;letter-spacing:.14em"]],"c":["HOY"]},"\n"]},"\n",{"e":"div","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","cursorLeft","%;top:0;bottom:0;width:3px;transform:translateX(-50%);background:#E5937F;pointer-events:none;transition:left ","motion",""]}]],"c":["\n",{"e":"span","a":[["style","position:absolute;top:-4px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid #E5937F"]],"c":[]},"\n"]},"\n",{"e":"input","a":[["id","cielo-fecha"],["type","range"],["min","0"],["max","2880"],["step","1"],["value",{"w":"rangeValue"}],["aria-label","Fecha"],["aria-valuetext",{"w":"date.accessible"}],["onInput",{"on":"input","w":"scrub"}],["onChange",{"on":"change","w":"scrub"}],["style","position:absolute;inset:0;width:100%;height:100%;box-sizing:border-box;margin:0;opacity:0;cursor:ew-resize"]],"c":[]},"\n"]},"\n",{"e":"div","a":[["aria-hidden","true"],["style","position:relative;height:24px;border-top:1px solid rgba(75,45,66,.5);font:11px 'Space Mono',monospace;letter-spacing:.14em"]],"c":["\n",{"for":"months","as":"month","c":["\n",{"e":"span","a":[["style",{"p":["position:absolute;left:","month.left","%;top:0;padding:4px 0 0 5px;border-left:1px solid #4B2D42"]}]],"c":[{"t":["","month.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","margin-top:14px;border-top:1.5px solid #4B2D42;border-bottom:1.5px solid #4B2D42"]],"c":["\n",{"e":"summary","a":[["class","c-sum"],["style","display:flex;align-items:center;gap:10px;min-height:46px;padding:0 2px;cursor:pointer"]],"c":["\n",{"e":"span","a":[["style","font-size:18px;font-weight:500;line-height:1;letter-spacing:-.02em"]],"c":["Puntos del cielo"]},"\n",{"e":"span","a":[["style","font-size:14px;line-height:1.2"]],"c":["Asteroides, centauros, Lilith y los nodos"]},"\n",{"e":"span","a":[["style","flex:none;margin-left:auto;font:11px 'Space Mono',monospace;letter-spacing:.06em"]],"c":[{"t":["","pointsPanel.count",""]}]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","flex:none"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));column-gap:28px;padding:2px 0 10px"]],"c":["\n",{"for":"pointsPanel.groups","as":"g","c":["\n",{"e":"div","a":[["role","group"],["key",{"w":"g.key"}],["aria-label",{"w":"g.name"}],["style","min-width:0;padding-top:6px;border-top:1px solid rgba(75,45,66,.38)"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:baseline;justify-content:space-between;margin-bottom:3px"]],"c":["\n",{"e":"h3","a":[["style","margin:0;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":[{"t":["","g.name",""]}]},"\n",{"e":"button","a":[["type","button"],["class","c-link"],["onClick",{"on":"click","w":"g.toggle"}],["aria-label",{"w":"g.toggleAria"}]],"c":[{"t":["","g.toggleLabel",""]}]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:1fr 1fr;column-gap:8px"]],"c":["\n",{"for":"g.items","as":"it","c":["\n",{"e":"button","a":[["type","button"],["role","checkbox"],["class","c-check"],["key",{"w":"it.key"}],["onClick",{"on":"click","w":"it.pick"}],["aria-checked",{"w":"it.checked"}],["style",{"p":["display:flex;align-items:center;gap:7px;min-width:0;min-height:26px;padding:0;border:0;background:transparent;color:#4B2D42;font:500 14px 'Inter Tight',system-ui,sans-serif;text-align:left;cursor:pointer;opacity:","it.dim",""]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;flex:none;width:15px;height:15px;box-sizing:border-box;border:1.5px solid #4B2D42;background:","it.box",";color:#A9C8D8"]}]],"c":[{"e":"svg","a":[["width","11"],["height","11"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.8"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["opacity:","it.check",""]}]],"c":[{"e":"path","a":[["d","M2.4 6l2.2 2.2 4.8-4.8"]],"c":[]}]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","display:grid;place-items:center;flex:none;width:19px;height:19px;border-radius:50%;background:#4B2D42;color:#F8E6EE"]],"c":[{"e":"span","a":[["class",{"w":"it.markClass"}],["style",{"p":["font-size:","it.markSize",""]}]],"c":[{"t":["","it.mark",""]}]}]},"\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","it.name",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["style","display:flex;align-items:center;gap:26px;padding:10px 0 12px;border-top:1px solid rgba(75,45,66,.38)"]],"c":["\n",{"for":"pointsPanel.options","as":"o","c":["\n",{"e":"div","a":[["role","group"],["key",{"w":"o.key"}],["aria-label",{"w":"o.label"}],["style","display:flex;flex:none;align-items:center;gap:6px"]],"c":["\n",{"e":"span","a":[["style","margin-right:4px;font-size:14px;font-weight:600"]],"c":[{"t":["","o.label",""]}]},"\n",{"for":"o.choices","as":"c","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"c.className"}],["key",{"w":"c.key"}],["onClick",{"on":"click","w":"c.pick"}],["aria-pressed",{"w":"c.pressed"}],["style",{"p":["min-height:30px;padding:0 9px;border:1.5px solid #4B2D42;background:","c.bg",";color:","c.fg",";font:10px/1.2 'Space Mono',monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","c.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:0;font-size:13px;line-height:1.35"]],"c":[{"t":["","pointsPanel.note",""]}]},"\n"]},"\n"]},"\n"]},"\n"]}]},{"w":390,"h":844,"mobile":true,"css":":host{all:initial;display:block;-webkit-font-smoothing:antialiased}\n.ab-root{background:none!important}.ab-root>.grain{display:none!important}\n:host{margin:0;background:#A9C8D8}\na{color:#4B2D42}\n.grain{position:absolute;inset:0;pointer-events:none;background-image:url(img/grain.svg);mix-blend-mode:overlay;opacity:.55}\n.glyph{font-family:'Noto Sans Symbols','Apple Symbols','Segoe UI Symbol',sans-serif;font-variant-emoji:text;font-weight:700;line-height:1;font-style:normal}\n.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.c-chip,.c-row,.p-chip{transition:background-color .2s,color .2s}\n.c-chip:hover,.c-row:hover{background-color:rgba(75,45,66,.12)!important}\n.c-play:hover{background-color:#7E3D4B!important}\n.p-chip{background:transparent;color:#4B2D42}\n.p-chip[aria-pressed='true']{background:#4B2D42;color:#A9C8D8}\n:focus-visible{outline:2px solid #4B2D42;outline-offset:3px}\n.c-planet:focus-visible,.nav-dark:focus-visible{outline-color:#F2DC8F}\n.c-planet:hover .dot{outline:3.5px solid #F8E6EE;outline-offset:1.75px}\n.c-planet[aria-pressed=\"true\"] .dot{box-shadow:0 0 0 3.5px #4B2D42,0 0 0 7px #F8E6EE}\n.nav-dark:focus-visible{outline-offset:-3px}\n.c-bars:focus-within{outline:2px solid #4B2D42;outline-offset:3px}\n.abbr{font-family:'Inter Tight',system-ui,sans-serif;font-weight:700;line-height:1;letter-spacing:-.02em;font-style:normal}\n.c-sum{list-style:none;transition:background-color .2s}\n.c-sum::-webkit-details-marker{display:none}\n.c-sum:hover{background-color:rgba(75,45,66,.08)}\n.chev{transition:transform .25s cubic-bezier(.2,.8,.2,1)}\ndetails[open] .chev{transform:rotate(180deg)}\n.c-check:hover>span:first-child{background-color:rgba(75,45,66,.18)}\n.c-check[aria-checked=\"true\"]:hover>span:first-child{background-color:#4B2D42;filter:brightness(1.25)}\n.c-link{min-height:32px;padding:0 2px;border:0;background:transparent;color:#4B2D42;font:11px/1.25 'Space Mono',monospace;text-decoration:underline;text-underline-offset:2px;cursor:pointer}\n.c-link:hover{text-decoration-thickness:2px}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}\n}\n","tpl":[{"e":"div","a":[["class","ab-root"],["style","position:relative;width:390px;overflow:clip;display:flex;flex-direction:column;background:#A9C8D8;color:#4B2D42;font-family:'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"div","a":[["class","grain"]],"c":[]},"\n",{"e":"main","a":[["style","position:relative;flex:1 0 auto;padding:16px 18px 30px"]],"c":["\n",{"e":"h1","a":[["class","vh"]],"c":["Hoy: el cielo"]},"\n",{"e":"section","a":[["aria-label","Fecha"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:flex-end;justify-content:space-between;gap:10px"]],"c":["\n",{"e":"time","a":[["datetime",{"w":"date.iso"}],["style","white-space:nowrap;font:900 92px/.8 'Big Shoulders Display','Arial Narrow',sans-serif;letter-spacing:-.035em"]],"c":[{"t":["","date.headline",""]}]},"\n",{"e":"div","a":[["style","display:grid;gap:3px;padding-bottom:2px;text-align:right;font:10px/1.3 'Space Mono',monospace;letter-spacing:.12em;text-transform:uppercase"]],"c":["\n",{"e":"span","a":[],"c":[{"t":["","date.weekday",""]}]},"\n",{"e":"span","a":[],"c":[{"t":["","date.year",""]}]},"\n",{"e":"span","a":[],"c":[{"t":["","date.clock"," hora local"]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:12px 0 0;font-size:17px;line-height:1.25"]],"c":[{"t":["","date.relative",""]}]},"\n",{"e":"div","a":[["role","group"],["aria-label","Controles de fecha"],["style","display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:14px"]],"c":["\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"previousDay"}],["style","height:44px;padding:0 6px;border:1.5px solid #4B2D42;background:transparent;color:#4B2D42;cursor:pointer;white-space:nowrap;font:12px 'Space Mono',monospace"]],"c":["−1 día"]},"\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"resetDate"}],["style","height:44px;padding:0 6px;border:1.5px solid #4B2D42;background:transparent;color:#4B2D42;cursor:pointer;white-space:nowrap;font:12px 'Space Mono',monospace"]],"c":["Hoy"]},"\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"nextDay"}],["style","height:44px;padding:0 6px;border:1.5px solid #4B2D42;background:transparent;color:#4B2D42;cursor:pointer;white-space:nowrap;font:12px 'Space Mono',monospace"]],"c":["+1 día"]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,2fr);gap:6px;margin-top:6px"]],"c":["\n",{"e":"button","a":[["type","button"],["class","c-play"],["onClick",{"on":"click","w":"togglePlay"}],["aria-pressed",{"w":"play.pressed"}],["style","display:inline-flex;align-items:center;justify-content:center;gap:7px;height:44px;padding:0 8px;border:1.5px solid #4B2D42;background:#4B2D42;color:#A9C8D8;cursor:pointer;font:600 14px 'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"play.icon"}]],"c":[]}]},{"t":["\n","play.label","\n"]}]},"\n",{"e":"div","a":[["role","group"],["aria-label","Velocidad"],["style","display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px"]],"c":["\n",{"for":"speeds","as":"speed","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"speed.className"}],["onClick",{"on":"click","w":"speed.pick"}],["aria-pressed",{"w":"speed.pressed"}],["style",{"p":["height:44px;padding:0 4px;border:1.5px solid #4B2D42;background:","speed.bg",";color:","speed.fg",";cursor:pointer;white-space:nowrap;font:12px 'Space Mono',monospace"]}]],"c":[{"t":["","speed.label",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-label","Rueda del cielo"],["style","position:relative;width:354px;height:354px;margin-top:22px"]],"c":["\n",{"e":"div","a":[["style","position:absolute;left:0;top:0;width:620px;height:620px;border-radius:50%;background:#4B2D42;transform:scale(.571);transform-origin:0 0"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","620"],["height","620"],["viewBox","0 0 620 620"],["style","position:absolute;inset:0;pointer-events:none"]],"c":["\n",{"e":"g","a":[["stroke","#4B2D42"],["stroke-width","1.5"]],"c":["\n",{"e":"path","a":[["fill","#E5937F"],["d",{"w":"wheel.fire"}]],"c":[]},"\n",{"e":"path","a":[["fill","#C2D1A9"],["d",{"w":"wheel.earth"}]],"c":[]},"\n",{"e":"path","a":[["fill","#F2DC8F"],["d",{"w":"wheel.air"}]],"c":[]},"\n",{"e":"path","a":[["fill","#A9C8D8"],["d",{"w":"wheel.water"}]],"c":[]},"\n"]},"\n",{"e":"path","a":[["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".45"],["stroke-width","1.5"],["d",{"w":"wheel.ticks"}]],"c":[]},"\n",{"e":"circle","a":[["cx","310"],["cy","310"],["r","169"],["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".3"],["stroke-width","1.5"]],"c":[]},"\n",{"e":"g","a":[["fill","none"],["opacity",".14"]],"c":["\n",{"e":"path","a":[["stroke","#E5937F"],["stroke-width","3"],["d",{"w":"dim.opposition"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#E5937F"],["stroke-width","2.6"],["stroke-dasharray","9 7"],["d",{"w":"dim.square"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#A9C8D8"],["stroke-width","2.6"],["d",{"w":"dim.trine"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#C2D1A9"],["stroke-width","2.2"],["stroke-dasharray","6 6"],["d",{"w":"dim.sextile"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#F1C6DA"],["stroke-width","2"],["stroke-dasharray","1.5 6"],["stroke-linecap","round"],["d",{"w":"dim.quincunx"}]],"c":[]},"\n"]},"\n",{"e":"g","a":[["fill","none"]],"c":["\n",{"e":"path","a":[["stroke","#E5937F"],["stroke-width","3"],["d",{"w":"lit.opposition"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#E5937F"],["stroke-width","2.6"],["stroke-dasharray","9 7"],["d",{"w":"lit.square"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#A9C8D8"],["stroke-width","2.6"],["d",{"w":"lit.trine"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#C2D1A9"],["stroke-width","2.2"],["stroke-dasharray","6 6"],["d",{"w":"lit.sextile"}]],"c":[]},"\n",{"e":"path","a":[["stroke","#F1C6DA"],["stroke-width","2"],["stroke-dasharray","1.5 6"],["stroke-linecap","round"],["d",{"w":"lit.quincunx"}]],"c":[]},"\n"]},"\n",{"e":"path","a":[["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".5"],["stroke-width","1.4"],["d",{"w":"leaders"}]],"c":[]},"\n",{"e":"path","a":[["fill","#F8E6EE"],["opacity",".95"],["d",{"w":"dots"}]],"c":[]},"\n"]},"\n",{"for":"signs","as":"sign","c":["\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style",{"p":["position:absolute;left:","sign.x","px;top:","sign.y","px;transform:translate(-50%,-50%);color:#2A1520;font-size:26px;pointer-events:none"]}]],"c":[{"t":["","sign.glyph",""]}]},"\n"]},"\n",{"e":"div","a":[["aria-hidden","true"],["style","position:absolute;left:50%;top:50%;width:96px;height:96px;transform:translate(-50%,-50%);overflow:hidden;border-radius:50%;outline:1.5px solid rgba(248,230,238,.3);pointer-events:none"]],"c":["\n",{"e":"span","a":[["style",{"p":["position:absolute;left:0;top:0;width:48px;height:96px;background:","moon.left",""]}]],"c":[]},"\n",{"e":"span","a":[["style",{"p":["position:absolute;right:0;top:0;width:48px;height:96px;background:","moon.right",""]}]],"c":[]},"\n",{"e":"span","a":[["style",{"p":["position:absolute;left:50%;top:0;width:calc(","moon.width","px * 96 / 90);height:96px;transform:translateX(-50%);border-radius:50%;background:","moon.ellipse",""]}]],"c":[]},"\n"]},"\n",{"for":"planets","as":"planet","c":["\n",{"e":"div","a":[["key",{"w":"planet.key"}],["style",{"p":["position:absolute;inset:0;pointer-events:none;z-index:","planet.layer",";transform:rotate(","planet.arm","deg);transition:transform ","motion",""]}]],"c":["\n",{"e":"button","a":[["type","button"],["class","c-planet"],["aria-label",{"w":"planet.aria"}],["aria-pressed",{"w":"planet.pressed"}],["onClick",{"on":"click","w":"planet.pick"}],["style",{"p":["position:absolute;left:","planet.left","px;top:","planet.top","px;width:","planet.hit","px;height:","planet.hit","px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;pointer-events:auto"]}]],"c":["\n",{"e":"span","a":[["class","dot"],["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;width:","planet.size","px;height:","planet.size","px;border-radius:50%;background:#F8E6EE;color:#2A1520;transform:rotate(","planet.counter","deg);transition:transform ","motion",",box-shadow .2s"]}]],"c":[{"e":"span","a":[["class",{"w":"planet.markClass"}],["style",{"p":["font-size:","planet.font","px"]}]],"c":[{"t":["","planet.glyph",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:12px 0 0;text-align:center;font:11px 'Space Mono',monospace;letter-spacing:.06em"]],"c":[{"t":["","moon.caption",""]}]},"\n",{"if":"showChips","c":["\n",{"e":"div","a":[["aria-hidden","true"],["style",{"p":["display:grid;grid-template-columns:repeat(","chipColumns",",minmax(0,1fr));margin-top:14px;border:1.5px solid #4B2D42"]}]],"c":["\n",{"for":"planets","as":"planet","c":["\n",{"e":"button","a":[["type","button"],["class","p-chip"],["key",{"w":"planet.key"}],["tabindex","-1"],["onClick",{"on":"click","w":"planet.pick"}],["aria-pressed",{"w":"planet.pressed"}],["style","display:grid;place-items:center;height:44px;padding:0;border:0;cursor:pointer"]],"c":[{"e":"span","a":[["class",{"w":"planet.markClass"}],["style",{"p":["font-size:","planet.chipFont",""]}]],"c":[{"t":["","planet.glyph",""]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","margin-top:12px;border-top:1.5px solid #4B2D42;border-bottom:1.5px solid #4B2D42"]],"c":["\n",{"e":"summary","a":[["class","c-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 2px;cursor:pointer"]],"c":["\n",{"e":"span","a":[["style","font-size:17px;font-weight:500;line-height:1.1;letter-spacing:-.02em"]],"c":["Puntos del cielo"]},"\n",{"e":"span","a":[["style","flex:none;margin-left:auto;font:11px 'Space Mono',monospace;letter-spacing:.06em"]],"c":[{"t":["","pointsPanel.count",""]}]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","flex:none"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"e":"div","a":[["style","padding:0 0 12px"]],"c":["\n",{"for":"pointsPanel.groups","as":"g","c":["\n",{"e":"div","a":[["role","group"],["key",{"w":"g.key"}],["aria-label",{"w":"g.name"}],["style","padding:4px 0 6px;border-top:1px solid rgba(75,45,66,.38)"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:center;justify-content:space-between"]],"c":["\n",{"e":"h3","a":[["style","margin:0;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":[{"t":["","g.name",""]}]},"\n",{"e":"button","a":[["type","button"],["class","c-link"],["onClick",{"on":"click","w":"g.toggle"}],["aria-label",{"w":"g.toggleAria"}]],"c":[{"t":["","g.toggleLabel",""]}]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:1fr 1fr;column-gap:10px"]],"c":["\n",{"for":"g.items","as":"it","c":["\n",{"e":"button","a":[["type","button"],["role","checkbox"],["class","c-check"],["key",{"w":"it.key"}],["onClick",{"on":"click","w":"it.pick"}],["aria-checked",{"w":"it.checked"}],["style",{"p":["display:flex;align-items:center;gap:8px;min-width:0;min-height:40px;padding:0;border:0;background:transparent;color:#4B2D42;font:500 15px 'Inter Tight',system-ui,sans-serif;text-align:left;cursor:pointer;opacity:","it.dim",""]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;flex:none;width:18px;height:18px;box-sizing:border-box;border:1.5px solid #4B2D42;background:","it.box",";color:#A9C8D8"]}]],"c":[{"e":"svg","a":[["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.8"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["opacity:","it.check",""]}]],"c":[{"e":"path","a":[["d","M2.4 6l2.2 2.2 4.8-4.8"]],"c":[]}]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","display:grid;place-items:center;flex:none;width:20px;height:20px;border-radius:50%;background:#4B2D42;color:#F8E6EE"]],"c":[{"e":"span","a":[["class",{"w":"it.markClass"}],["style",{"p":["font-size:","it.markSize",""]}]],"c":[{"t":["","it.mark",""]}]}]},"\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","it.name",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;gap:8px;padding-top:10px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"for":"pointsPanel.options","as":"o","c":["\n",{"e":"div","a":[["role","group"],["key",{"w":"o.key"}],["aria-label",{"w":"o.label"}],["style","display:grid;grid-template-columns:62px 1fr 1fr;align-items:center;gap:6px"]],"c":["\n",{"e":"span","a":[["style","font-size:15px;font-weight:600"]],"c":[{"t":["","o.label",""]}]},"\n",{"for":"o.choices","as":"c","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"c.className"}],["key",{"w":"c.key"}],["onClick",{"on":"click","w":"c.pick"}],["aria-pressed",{"w":"c.pressed"}],["style",{"p":["min-height:40px;padding:0 4px;border:1.5px solid #4B2D42;background:","c.bg",";color:","c.fg",";font:11px/1.2 'Space Mono',monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","c.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:4px 0 0;font-size:14px;line-height:1.35"]],"c":[{"t":["","pointsPanel.note",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-label","Astro seleccionado"],["aria-live","polite"],["style","margin-top:20px;padding-top:14px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:center;gap:12px;min-height:50px"]],"c":["\n",{"e":"span","a":[["class",{"w":"selected.markClass"}],["aria-hidden","true"],["style",{"p":["font-size:","selected.markSize",""]}]],"c":[{"t":["","selected.glyph",""]}]},"\n",{"e":"div","a":[["style","display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px"]],"c":["\n",{"e":"h2","a":[["style","margin:0;font-size:28px;font-weight:400;line-height:.95;letter-spacing:-.045em"]],"c":[{"t":["","selected.title",""]}]},"\n",{"e":"span","a":[["style","white-space:nowrap;font:11px 'Space Mono',monospace;letter-spacing:.05em"]],"c":[{"t":["","selected.degree",""]}]},"\n",{"if":"selected.retro","c":["\n",{"e":"span","a":[["aria-label","Retrógrado"],["style","align-self:center;padding:2px 5px;background:#E5937F;color:#2A1520;font:11px 'Space Mono',monospace"]],"c":["R"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:10px 0 10px;font-size:16px;line-height:1.35"]],"c":[{"t":["","selected.interpretation","","selected.retroNote",""]}]},"\n",{"e":"div","a":[["role","group"],["aria-label","Aspectos"],["style","display:grid;border-top:1px solid rgba(75,45,66,.3)"]],"c":["\n",{"for":"selectedAspects","as":"aspect","c":["\n",{"e":"button","a":[["type","button"],["class","c-row"],["onClick",{"on":"click","w":"aspect.pick"}],["style","display:grid;grid-template-columns:14px 1fr auto;align-items:center;gap:10px;min-height:44px;padding:0 2px;border:0;border-bottom:1px solid rgba(75,45,66,.3);background:transparent;color:#4B2D42;cursor:pointer;text-align:left;font:500 15px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"aspect.icon"}]],"c":[]}]},"\n",{"e":"span","a":[],"c":[{"t":["","aspect.label",""]}]},{"e":"span","a":[["style","font:11px 'Space Mono',monospace"]],"c":[{"t":["","aspect.orb",""]}]},"\n"]},"\n"]},"\n",{"if":"withoutAspects","c":[{"e":"p","a":[["style","margin:0;padding:12px 0;font-size:15px"]],"c":["Sin aspectos exactos hoy."]}]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-labelledby","cielo-m-fases"],["style","margin-top:26px;padding-top:12px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"h2","a":[["id","cielo-m-fases"],["style","margin:0;font-size:22px;font-weight:400;line-height:1;letter-spacing:-.04em"]],"c":["Fases de la Luna"]},"\n",{"e":"p","a":[["style","margin:6px 0 14px;font:11px/1.35 'Space Mono',monospace;letter-spacing:.1em;text-transform:uppercase"]],"c":[{"t":["","date.accessible",""]}]},"\n",{"e":"div","a":[["class","c-bars"],["style","position:relative;height:84px"]],"c":["\n",{"e":"div","a":[["aria-hidden","true"],["style","position:absolute;inset:0;display:flex;align-items:stretch;pointer-events:none"]],"c":["\n",{"for":"dayGroups","as":"days","c":["\n",{"for":"days","as":"day","c":["\n",{"e":"div","a":[["style","position:relative;flex:1 1 0;min-width:0"]],"c":["\n",{"e":"span","a":[["style",{"p":["position:absolute;left:50%;bottom:13px;width:70%;height:","day.height","px;transform:translateX(-50%);background:#4B2D42"]}]],"c":[]},"\n",{"if":"day.hasMarker","c":["\n",{"e":"span","a":[["style",{"p":["position:absolute;left:50%;bottom:2px;width:7px;height:7px;transform:translateX(-50%);border-radius:","day.radius",";background:","day.color",";outline:1px solid #4B2D42"]}]],"c":[]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","todayLeft","%;top:0;bottom:0;border-left:1px solid #4B2D42;pointer-events:none"]}]],"c":["\n",{"e":"span","a":[["style","position:absolute;top:1px;left:4px;padding:0 3px;background:#A9C8D8;color:#4B2D42;font:10px 'Space Mono',monospace;letter-spacing:.14em"]],"c":["HOY"]},"\n"]},"\n",{"e":"div","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","cursorLeft","%;top:0;bottom:0;width:3px;transform:translateX(-50%);background:#E5937F;pointer-events:none;transition:left ","motion",""]}]],"c":["\n",{"e":"span","a":[["style","position:absolute;top:-4px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:7px solid #E5937F"]],"c":[]},"\n"]},"\n",{"e":"input","a":[["id","cielo-m-fecha"],["type","range"],["min","0"],["max","2880"],["step","1"],["value",{"w":"rangeValue"}],["aria-label","Fecha"],["aria-valuetext",{"w":"date.accessible"}],["onInput",{"on":"input","w":"scrub"}],["onChange",{"on":"change","w":"scrub"}],["style","position:absolute;inset:0;width:100%;height:100%;box-sizing:border-box;margin:0;opacity:0;cursor:ew-resize"]],"c":[]},"\n"]},"\n",{"e":"div","a":[["aria-hidden","true"],["style","position:relative;height:24px;border-top:1px solid rgba(75,45,66,.5);font:11px 'Space Mono',monospace;letter-spacing:.14em"]],"c":["\n",{"for":"months","as":"month","c":["\n",{"e":"span","a":[["style",{"p":["position:absolute;left:","month.left","%;top:0;height:20px;border-left:1px solid #4B2D42"]}]],"c":[]},"\n",{"e":"span","a":[["style",{"p":["position:absolute;left:","month.left","%;top:0;padding:4px 5px 0;transform:translateX(calc(-100% * clamp(0, (","month.left"," - 86) / 4, 1)))"]}]],"c":[{"t":["","month.label",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:8px 0 0;font-size:13px;line-height:1.3"]],"c":["Desliza sobre las barras para moverte por los días."]},"\n"]},"\n",{"e":"section","a":[["aria-label","Lo que viene"],["style","margin-top:26px;padding-top:12px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"h2","a":[["style","margin:0 0 8px;font-size:22px;font-weight:400;line-height:1;letter-spacing:-.04em"]],"c":["Lo que viene"]},"\n",{"e":"div","a":[["style","display:grid;border-top:1px solid rgba(75,45,66,.3)"]],"c":["\n",{"for":"upcoming","as":"event","c":["\n",{"e":"button","a":[["type","button"],["class","c-row"],["onClick",{"on":"click","w":"event.pick"}],["style","display:grid;grid-template-columns:58px 1fr 14px;align-items:center;gap:8px;min-height:44px;padding:4px 0;border:0;border-bottom:1px solid rgba(75,45,66,.3);background:transparent;color:#4B2D42;cursor:pointer;text-align:left;font:500 15px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"span","a":[["style","font:11px 'Space Mono',monospace;letter-spacing:.04em"]],"c":[{"t":["","event.shortDate",""]}]},{"e":"span","a":[],"c":[{"t":["","event.text",""]}]},"\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M2 7h9M7.5 3.5 11 7l-3.5 3.5"]],"c":[]}]},"\n"]},"\n"]},"\n",{"if":"withoutUpcoming","c":[{"e":"p","a":[["style","margin:0;padding:12px 0;font-size:15px"]],"c":["Sin más eventos en esta línea de tiempo."]}]},"\n"]},"\n"]},"\n"]},"\n"]}]}]}, {
  Logic: Component
});
})();

ASTRO_BOARDS["carta"] = (function () {
class Component extends DCLogic {
  static makeAstroEngine() { return makeAstro(); }

  constructor(props) {
    super(props);
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    this.state = {
      name: 'Martina',
      dateStr: '1992-03-14',
      timeStr: '08:30',
      cityId: 'rosario-ar',
      system: 'placidus',
      noTime: false,
      mode: 'natal',
      transitDateStr: now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()),
      year: now.getFullYear(),
      returnCityId: '',
      selected: 'natal:sun',
      aspectsOff: { quincunx: true },
      // La búsqueda de ciudad en curso: en qué campo, lo escrito, la sugerencia marcada y si la lista sale encima.
      citySearch: null,
      // Qué puntos se ven en la carta y cómo se calculan los nodos, Lilith y las partes (se guarda entre visitas).
      points: [],
      nodeType: 'mean',
      lilithType: 'mean',
      partsMode: 'same',
      // En escritorio, la columna derecha muestra la lectura o el panel de puntos.
      pane: 'reading'
    };
    this._localCharts = {};
    this._armAngles = new Map();
    this._signStyles = [
      'de forma directa, impulsiva y valiente',
      'con calma, constancia y sensualidad',
      'con curiosidad, rapidez y ganas de conversar',
      'con sensibilidad, memoria y ganas de cuidar',
      'con calidez, orgullo y ganas de brillar',
      'con detalle, método y espíritu de servicio',
      'buscando equilibrio, belleza y acuerdos',
      'con intensidad, profundidad y control',
      'con entusiasmo, humor y sed de sentido',
      'con ambición, paciencia y responsabilidad',
      'con originalidad, distancia y sentido de grupo',
      'con empatía, imaginación y entrega'
    ];
    this._bodyFunctions = {
      sun: 'tu identidad y lo que te da energía',
      moon: 'tus emociones y lo que necesitas para sentirte a salvo',
      mercury: 'tu forma de pensar y de comunicar',
      venus: 'cómo amas, qué disfrutas y qué valoras',
      mars: 'cómo deseas, actúas y te defiendes',
      jupiter: 'dónde creces y confías',
      saturn: 'dónde maduras a fuerza de esfuerzo y límites',
      uranus: 'dónde buscas libertad y cambios bruscos',
      neptune: 'dónde sueñas, te inspiras o te confundes',
      pluto: 'dónde vives transformaciones profundas',
      node: 'hacia dónde te empuja el crecimiento',
      southnode: 'lo que ya sabes hacer y tiendes a repetir por costumbre',
      lilith: 'lo que no se deja domesticar: tu deseo propio y lo que aprendiste a callar',
      fortune: 'dónde el bienestar te llega con más facilidad',
      misfortune: 'dónde las cosas se traban y te piden paciencia',
      vertex: 'los encuentros que parecen cosa del destino',
      ceres: 'cómo cuidas, nutres y te dejas cuidar',
      pallas: 'tu inteligencia práctica y tu forma de resolver',
      juno: 'lo que buscas en un compromiso de pareja',
      vesta: 'aquello a lo que te entregas con devoción',
      psyche: 'tu sensibilidad para conectar de alma a alma',
      eros: 'tu deseo y lo que te apasiona',
      icarus: 'tus ganas de ir más allá y el riesgo de pasarte',
      chiron: 'tu herida más honda y el don de acompañar a otros a sanar',
      pholus: 'lo pequeño que desata cambios grandes',
      nessus: 'los excesos y abusos heredados que te toca cortar',
      chariklo: 'cómo cuidas los límites y el espacio de los demás',
      eris: 'lo que reclama su lugar aunque despierte discordia'
    };
    // Puntos que dependen de la hora y el lugar: sin hora de nacimiento no se muestran.
    this._timeBound = new Set(['fortune', 'misfortune', 'vertex']);
    // Nombres cortos para la franja y el panel.
    this._shortNames = { node: 'Nodo norte', fortune: 'Fortuna', misfortune: 'Infortunio' };
    this._houseAreas = [
      'la identidad y el cuerpo',
      'el dinero y lo que valoras',
      'la comunicación y el entorno cercano',
      'el hogar y las raíces',
      'la creatividad y el placer',
      'la rutina y la salud',
      'la pareja y los socios',
      'la intimidad y las crisis',
      'los viajes y las creencias',
      'la vocación y la imagen pública',
      'las amistades y los proyectos',
      'lo oculto y el descanso'
    ];
    this._elements = [
      { id: 'fuego', name: 'Fuego', phrase: 'el fuego', color: '#E5937F', icon: 'M6 1.5L11 10.5H1Z' },
      { id: 'tierra', name: 'Tierra', phrase: 'la tierra', color: '#C2D1A9', icon: 'M1 1.5h10L6 10.5ZM3.2 5h5.6' },
      { id: 'aire', name: 'Aire', phrase: 'el aire', color: '#F2DC8F', icon: 'M6 1.5L11 10.5H1ZM2.8 7h6.4' },
      { id: 'agua', name: 'Agua', phrase: 'el agua', color: '#A9C8D8', icon: 'M1 1.5h10L6 10.5Z' }
    ];
    this._modalities = [
      { id: 'cardinal', name: 'Cardinal', phrase: 'lo cardinal' },
      { id: 'fija', name: 'Fija', phrase: 'lo fijo' },
      { id: 'mutable', name: 'Mutable', phrase: 'lo mutable' }
    ];
    this._aspectIcons = {
      conjunction: 'M8.6 5.8a3.2 3.2 0 1 1-6.4 0a3.2 3.2 0 1 1 6.4 0ZM7.7 8.1l3.8 3.7',
      opposition: 'M5.1 7a1.8 1.8 0 1 1-3.6 0a1.8 1.8 0 1 1 3.6 0ZM12.5 7a1.8 1.8 0 1 1-3.6 0a1.8 1.8 0 1 1 3.6 0ZM5.1 7h3.8',
      square: 'M3 3h8v8H3Z',
      trine: 'M7 2.5l5 8.8H2Z',
      sextile: 'M7 2v10M2.7 4.5l8.6 5M2.7 9.5l8.6-5',
      quincunx: 'M2 9h10M3.2 5.3L7 9l3.8-3.7M7 9v2.5'
    };
    this._cityOptions = this.astro().cities.map(city => ({ ...city, label: city.name + ', ' + city.country }));
    this._aspectTypes = Object.keys(this._aspectIcons).map(id => ({
      ...this.astro().ASPECTS.find(aspect => aspect.id === id),
      icon: this._aspectIcons[id]
    }));
    this._typeById = new Map(this._aspectTypes.map(type => [type.id, type]));
    // Los datos de nacimiento se guardan entre visitas; Vínculos los usa como primera persona.
    Object.assign(this.state, this.savedBirth());
    // Por defecto, los diez planetas y el nodo norte, como antes de poder elegir.
    this.state.points = this.astro().BODIES.map(body => body.id);
    Object.assign(this.state, this.savedPoints());
  }

  store() {
    return typeof window !== 'undefined' && window.AstroStore ? window.AstroStore : null;
  }

  // Solo se recupera lo que sigue siendo válido (una fecha o una ciudad rota no debe romper la carta).
  savedBirth() {
    const store = this.store();
    const saved = store && store.get('carta');
    if (!saved || typeof saved !== 'object') return {};
    const out = {};
    if (typeof saved.name === 'string') out.name = saved.name.slice(0, 60);
    if (typeof saved.dateStr === 'string' && this.dateParts(saved.dateStr)) out.dateStr = saved.dateStr;
    if (typeof saved.timeStr === 'string' && this.timeParts(saved.timeStr)) out.timeStr = saved.timeStr;
    if (this._cityOptions.some(city => city.id === saved.cityId)) out.cityId = saved.cityId;
    if (['placidus', 'whole', 'equal', 'porphyry'].includes(saved.system)) out.system = saved.system;
    if (typeof saved.noTime === 'boolean') out.noTime = saved.noTime;
    return out;
  }

  // Cambia los datos de nacimiento y los guarda (una fecha u hora a medio escribir no pisa la última buena).
  setBirth(patch) {
    const store = this.store();
    if (store) {
      const next = { ...this.state, ...patch };
      const before = store.get('carta') || {};
      store.set('carta', {
        name: next.name,
        dateStr: this.dateParts(next.dateStr) ? next.dateStr : before.dateStr || this.state.dateStr,
        timeStr: this.timeParts(next.timeStr) ? next.timeStr : before.timeStr || this.state.timeStr,
        cityId: next.cityId,
        system: next.system,
        noTime: next.noTime
      });
    }
    this.setState(patch);
  }

  savedPoints() {
    const store = this.store();
    const saved = store && store.get('puntos');
    if (!saved || typeof saved !== 'object') return {};
    const out = {};
    if (Array.isArray(saved.points)) {
      const wanted = new Set(saved.points);
      out.points = this.astro().POINTS.filter(point => wanted.has(point.id)).map(point => point.id);
    }
    if (saved.node === 'mean' || saved.node === 'true') out.nodeType = saved.node;
    if (saved.lilith === 'mean' || saved.lilith === 'true') out.lilithType = saved.lilith;
    if (saved.parts === 'same' || saved.parts === 'reverse') out.partsMode = saved.parts;
    return out;
  }

  // Cambia qué puntos se ven o cómo se calculan, y lo guarda.
  setPoints(patch) {
    const store = this.store();
    if (store) {
      const next = { ...this.state, ...this.savedPoints(), ...patch };
      store.set('puntos', { points: next.points, node: next.nodeType, lilith: next.lilithType, parts: next.partsMode });
    }
    this.setState(patch);
  }

  select(key) {
    this.setState({ selected: key, pane: 'reading' });
  }

  // Lo que el motor necesita para calcular los puntos elegidos. Los tránsitos no llevan partes ni Vértex:
  // dependen del lugar y la hora de la carta.
  chartOptions(st, forTransit) {
    const classic = new Set(this.astro().BODIES.map(body => body.id));
    const points = st.points.filter(id => !classic.has(id) && !(forTransit && this._timeBound.has(id)));
    return { points, node: st.nodeType, lilith: st.lilithType, parts: st.partsMode };
  }

  art(t) { return /^(Sol|Nodo|Vértex)\b/.test(t) ? 'el ' + t : /^(Luna|Parte)\b/.test(t) ? 'la ' + t : t; }
  Art(t) { const s = this.art(t); return s.charAt(0).toUpperCase() + s.slice(1); }

  astro() {
    if (!this._astro) this._astro = Component.makeAstroEngine();
    return this._astro;
  }

  dateParts(value) {
    const match = /^(\d{4,6})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return null;
    const [, y, m, d] = match.map(Number);
    const probe = new Date(0);
    probe.setUTCFullYear(y, m - 1, d);
    return y > 0 && probe.getUTCFullYear() === y && probe.getUTCMonth() + 1 === m && probe.getUTCDate() === d
      ? { y, m, d }
      : null;
  }

  timeParts(value) {
    const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
    return match ? { hh: Number(match[1]), mi: Number(match[2]) } : null;
  }

  localChart(slot, date, time, city, system, opts) {
    const saved = this._localCharts[slot];
    if (!date || !time) return saved.result;
    const key = [date.y, date.m, date.d, time.hh, time.mi, city.id, system, JSON.stringify(opts)].join('/');
    if (saved && saved.key === key) return saved.result;

    let result;
    try {
      const chart = this.astro().chart({ ...date, ...time, tz: city.tz, lat: city.lat, lon: city.lon, system }, opts);
      result = { chart, error: '' };
    } catch (error) {
      if (!saved) throw error;
      result = { chart: saved.result.chart, error: 'Elige una fecha que se pueda calcular.' };
    }
    this._localCharts[slot] = { key, result };
    return result;
  }

  returnChart(sunLon, year, city, system, opts) {
    const astro = this.astro();
    const momentKey = sunLon + '/' + year;
    if (!this._returnMoment || this._returnMoment.key !== momentKey) {
      this._returnMoment = { key: momentKey, date: astro.solarReturn(sunLon, year) };
    }
    const date = this._returnMoment.date;
    if (!Number.isFinite(date.getTime())) return null;

    const key = [momentKey, city.id, system, JSON.stringify(opts)].join('/');
    if (this._solarChart && this._solarChart.key === key) return this._solarChart.chart;

    const chart = astro.chartAt(date, city.lat, city.lon, system, opts);
    this._solarChart = { key, chart };
    return chart;
  }

  crossAspects(transit, natal) {
    const saved = this._crossAspects;
    if (saved && saved.transit === transit && saved.natal === natal) return saved.aspects;
    const aspects = this.astro().aspects(
      Object.values(transit.positions), Object.values(natal.positions), { orbScale: .4 }
    );
    this._crossAspects = { transit, natal, aspects };
    return aspects;
  }

  point(angle, radius) {
    const radians = angle * Math.PI / 180;
    return {
      x: Number((270 - radius * Math.cos(radians)).toFixed(2)),
      y: Number((270 + radius * Math.sin(radians)).toFixed(2))
    };
  }

  segment(start, end) {
    return 'M' + start.x + ' ' + start.y + 'L' + end.x + ' ' + end.y;
  }

  radial(angle, inner, outer) {
    return this.segment(this.point(angle, inner), this.point(angle, outer));
  }

  sector(start, end) {
    const outer = 269.5;
    const inner = 238;
    const a = this.point(start, outer);
    const b = this.point(end, outer);
    const c = this.point(end, inner);
    const d = this.point(start, inner);
    return 'M' + a.x + ' ' + a.y + 'A' + outer + ' ' + outer + ' 0 0 0 ' + b.x + ' ' + b.y
      + 'L' + c.x + ' ' + c.y + 'A' + inner + ' ' + inner + ' 0 0 1 ' + d.x + ' ' + d.y + 'Z';
  }

  zodiac() {
    if (this._zodiac) return this._zodiac;
    const ring = { fuego: '', tierra: '', aire: '', agua: '', ticks: '' };
    const signs = this.astro().SIGNS.map(sign => {
      const start = sign.i * 30;
      ring[sign.element] += this.sector(start, start + 30);
      return { ...this.point(start + 15, 253.5), glyph: sign.glyph };
    });
    for (let angle = 0; angle < 360; angle += 5) {
      ring.ticks += this.radial(angle, angle % 10 === 0 ? 230 : 233, 237);
    }
    this._zodiac = { ring, signs };
    return this._zodiac;
  }

  continuous(previous, angle) {
    return previous === undefined ? angle : previous + this.astro().delta(angle, previous);
  }

  // Reparte los discos de una pista para que no se pisen. widthOf da el ancho (en grados) de cada disco:
  // los grupos que chocan se juntan y se abren alrededor de su posición media.
  fan(track, widthOf) {
    if (!track.length) return new Map();
    const ordered = track.slice().sort((a, b) => a.lon - b.lon);
    let widest = -1;
    let first = 0;
    // Open the circle at its widest gap so clusters can span 0° Aries.
    ordered.forEach((body, i) => {
      const next = ordered[(i + 1) % ordered.length];
      const gap = next.lon - body.lon + (i === ordered.length - 1 ? 360 : 0);
      if (gap > widest) {
        widest = gap;
        first = (i + 1) % ordered.length;
      }
    });

    // Each group keeps its bodies side by side; `offsets` are their places around the group's mean angle.
    const makeGroup = (bodies, sum) => {
      const steps = [0];
      for (let i = 1; i < bodies.length; i++) {
        steps.push(steps[i - 1] + (widthOf(bodies[i - 1]) + widthOf(bodies[i])) / 2);
      }
      const middle = steps.reduce((total, step) => total + step, 0) / steps.length;
      const center = sum / bodies.length;
      const offsets = steps.map(step => step - middle);
      return { bodies, sum, offsets, first: center + offsets[0], last: center + offsets[offsets.length - 1] };
    };
    const groups = [];
    for (let offset = 0; offset < ordered.length; offset += 1) {
      const index = first + offset;
      const body = ordered[index % ordered.length];
      const angle = body.lon + (index >= ordered.length ? 360 : 0);
      let group = makeGroup([body], angle);
      while (groups.length) {
        const left = groups[groups.length - 1];
        const needed = (widthOf(left.bodies[left.bodies.length - 1]) + widthOf(group.bodies[0])) / 2;
        if (group.first - left.last >= needed) break;
        groups.pop();
        group = makeGroup(left.bodies.concat(group.bodies), left.sum + group.sum);
      }
      groups.push(group);
    }

    const fanned = new Map();
    for (const group of groups) {
      const center = group.sum / group.bodies.length;
      group.bodies.forEach((body, i) => fanned.set(body.key, center + group.offsets[i]));
    }
    return fanned;
  }

  // Los planetas son discos de color, como en Vínculos: los natales en rosa claro y los tránsitos en amarillo.
  // Una línea fina une cada disco con su grado exacto, marcado con un punto en el círculo de los aspectos.
  wheelTrack(track, asc, radius, transit, selected, hub) {
    // Discos chicos, para que casi ninguno tenga que correrse de su grado: los planetas, un poco más
    // grandes que los nodos, Lilith, las partes y los asteroides. En el móvil la rueda se ve a 2/3.
    const phone = this.props && this.props.layout === 'phone';
    const discOf = body => (body.group === 'planetas' ? (phone ? 14 : 12) : (phone ? 11 : 9));
    const fanned = this.fan(track, body => 2 * Math.asin((discOf(body) + 2) / radius) * 180 / Math.PI);
    const color = transit ? '#F2DC8F' : '#F8E6EE';
    let leaders = '';
    let dots = '';
    const planets = track.map(body => {
      const disc = discOf(body);
      const angle = this.astro().norm(fanned.get(body.key) - asc);
      const exact = body.lon - asc;
      const placed = this.continuous(this._armAngles.get(body.key), angle);
      this._armAngles.set(body.key, placed);
      // La línea fina solo aparece si el disco tuvo que correrse de su grado. Los tránsitos marcan además
      // su grado en el borde del zodíaco; los natales, con el punto del círculo de los aspectos.
      const moved = Math.abs(this.astro().delta(fanned.get(body.key), body.lon)) > .5;
      if (transit) leaders += this.radial(exact, 231.5, 238);
      if (moved) {
        leaders += transit
          ? this.segment(this.point(exact, 231.5), this.point(angle, radius + disc + 1))
          : this.segment(this.point(angle, radius - disc - 1), this.point(exact, hub));
      }
      dots += this.dotPath(this.point(exact, hub), 3.1);
      const on = selected === body.key;
      const big = body.group === 'planetas';
      return {
        radius,
        arm: -placed,
        counter: placed,
        stack: on ? 3 : transit ? 2 : 1,
        glyph: body.glyph || body.short,
        markClass: body.glyph ? 'glyph' : 'abbr',
        size: 2 * disc,
        hit: 2 * disc + (phone ? 14 : 6),
        font: body.glyph ? (big ? (phone ? 18.5 : 15.5) : (phone ? 15 : 12)) : (phone ? 12.5 : 8.5),
        bg: color,
        aria: body.aria,
        pressed: String(on),
        pick: () => this.select(body.key)
      };
    });
    return { planets, leaders, dots };
  }

  dotPath({ x, y }, r) {
    return 'M' + (x - r).toFixed(2) + ' ' + y.toFixed(2) + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0';
  }

  drawWheel(chart, showHouses, natal, transit, byKey, aspects, selected) {
    const asc = showHouses ? chart.angles.asc : 0;
    const rotation = this.continuous(this._wheelRotation, asc);
    this._wheelRotation = rotation;
    // Las mismas proporciones que la rueda de Vínculos: con tránsitos hay dos pistas y el centro se achica.
    const hasTransits = transit.length > 0;
    const hub = hasTransits ? 127.5 : 147;
    let cusps = '';
    let axes = '';
    const axisLabels = [];
    const houseNumbers = [];
    if (showHouses) {
      const values = chart.houses.cusps;
      values.forEach((cusp, index) => {
        const angle = cusp - asc;
        const arc = this.astro().norm(values[(index + 1) % 12] - cusp);
        cusps += this.radial(angle, hub, 238);
        houseNumbers.push({ ...this.point(angle + arc / 2, hub + 10.5), label: index + 1 });
      });
      const { mc, dsc, ic } = chart.angles;
      axes = [asc, dsc, mc, ic].map(angle => this.radial(angle - asc, hub, 238)).join('');
      axisLabels.push(
        { ...this.point(0, hub - 15), label: 'ASC' },
        { ...this.point(mc - asc, hub - 15), label: 'MC' }
      );
    }

    const lines = Object.fromEntries(this._aspectTypes.map(type => [type.id, { dim: '', high: '' }]));
    const selectedBody = byKey.get(selected);
    const planetSelected = selectedBody && selectedBody.track !== 'angle';
    for (const aspect of aspects) {
      if (aspect.type === 'conjunction') continue;
      const a = byKey.get(aspect.aKey);
      const b = byKey.get(aspect.bKey);
      const emphasis = planetSelected && selected !== a.key && selected !== b.key ? 'dim' : 'high';
      lines[aspect.type][emphasis] += this.segment(this.point(a.lon - asc, hub), this.point(b.lon - asc, hub));
    }
    const inner = this.wheelTrack(natal, asc, hasTransits ? 166.5 : 196, false, selected, hub);
    const outer = this.wheelTrack(transit, asc, 209, true, selected, hub);
    return {
      ...this.zodiac(),
      rotation,
      counterRotation: -rotation,
      hubR: hub,
      guideR: hasTransits ? 188 : 0,
      cusps,
      axes,
      axisLabels,
      houseNumbers,
      lines,
      leaders: inner.leaders + outer.leaders,
      dots: { natal: inner.dots, transit: outer.dots },
      planets: inner.planets.concat(outer.planets)
    };
  }

  bodyRecord(body, lon, house, retro, track) {
    const position = this.astro().fmt(lon);
    const houseLabel = house ? 'Casa ' + house : '';
    return {
      ...body,
      lon,
      house,
      houseLabel,
      retro,
      track,
      position,
      key: track + ':' + body.id,
      aria: body.name + (track === 'transit' ? ' en tránsito' : '') + ', ' + position.text
        + (houseLabel ? ', ' + houseLabel.toLowerCase() : '') + (retro ? ', retrógrado' : '')
    };
  }

  bodies(chart, reference, showHouses, track) {
    const astro = this.astro();
    return astro.POINTS.filter(body => chart.positions[body.id]).map(body => {
      const { lon, retro } = chart.positions[body.id];
      const house = !showHouses ? null : chart === reference
        ? chart.houseOfBody[body.id]
        : astro.houseOf(lon, reference.houses.cusps);
      return this.bodyRecord(body, lon, house, retro, track);
    });
  }

  angles(chart, showHouses) {
    if (!showHouses) return [];
    return [
      { id: 'asc', name: 'Ascendente', short: 'ASC', glyph: '' },
      { id: 'mc', name: 'Medio Cielo', short: 'MC', glyph: '' }
    ].map(angle => {
      const lon = chart.angles[angle.id];
      const house = this.astro().houseOf(lon, chart.houses.cusps);
      return this.bodyRecord(angle, lon, house, false, 'angle');
    });
  }

  cards(natal, angles, selected, isReturn) {
    const cards = [];
    if (isReturn) {
      cards.push({ body: natal[0], label: angles.length && natal[0].house ? 'Sol en casa ' + natal[0].house : 'Sol del año' });
      if (angles.length) cards.push({ body: angles[0], label: 'Asc. del año' });
      cards.push({ body: natal[1], label: 'Luna del año' });
    } else {
      cards.push({ body: natal[0], label: 'Sol' }, { body: natal[1], label: 'Luna' });
      if (angles.length) cards.push({ body: angles[0], label: 'Ascendente' });
    }
    return cards.map(({ body, label, includeHouse }) => {
      const sign = this.astro().SIGNS[body.position.sign];
      const on = selected === body.key || (body.id === 'asc' && selected === null);
      const key = body.id === 'asc' ? null : body.key;
      return {
        label,
        aria: (body.id === 'asc' ? 'Leer el Ascendente. ' : '') + body.aria,
        glyph: sign.glyph,
        sign: sign.name,
        degree: body.position.short,
        house: '',
        bg: this._elements.find(element => element.id === sign.element).color,
        border: '1.5px solid ' + (on ? '#4B2D42' : 'rgba(75,45,66,.38)'),
        pressed: String(on),
        pick: () => this.select(key)
      };
    });
  }

  orbText(orb) {
    const minutes = Math.round(orb * 60);
    return Math.floor(minutes / 60) + '°' + String(minutes % 60).padStart(2, '0') + '′';
  }

  reading(body, aspects, byKey) {
    const style = this._signStyles[body.position.sign];
    const sign = body.position.signName;
    if (body.track === 'angle') {
      const asc = body.id === 'asc';
      const subject = asc ? 'El Ascendente' : 'El Medio Cielo';
      const meaning = asc ? 'cómo empiezas las cosas y cómo te presentas al mundo'
        : 'tu vocación y cómo te muestras en lo público';
      return {
        title: body.name + ' en ' + sign,
        text: subject + ' habla de ' + meaning + '. En ' + sign + ' se expresa ' + style + '.',
        aspects: [],
        transitDisplay: 'none',
        emptyDisplay: 'none',
        emptyText: ''
      };
    }

    const details = aspects
      .filter(aspect => aspect.aKey === body.key || aspect.bKey === body.key)
      .slice(0, 5)
      .map(aspect => {
        const other = byKey.get(aspect.aKey === body.key ? aspect.bKey : aspect.aKey);
        const type = this._typeById.get(aspect.type);
        return {
          name: type.name + ' con ' + (body.track === 'transit' ? 'tu ' + other.name : this.art(other.name)),
          icon: type.icon,
          orb: this.orbText(aspect.orb),
          motion: aspect.applying ? 'se acerca' : 'se separa',
          pick: () => this.select(other.key)
        };
      });
    return {
      title: body.name + ' en ' + sign + (body.house ? ', casa ' + body.house : ''),
      text: this.Art(body.name) + ' habla de ' + this._bodyFunctions[body.id] + '. En ' + sign + ' se expresa ' + style
        + (body.house ? ', y lo vives sobre todo en ' + this._houseAreas[body.house - 1] : '') + '.',
      aspects: details,
      transitDisplay: body.track === 'transit' ? 'block' : 'none',
      emptyDisplay: details.length ? 'none' : 'block',
      emptyText: body.track === 'transit' ? 'Ahora no toca ningún punto de tu carta.'
        : this.state.mode === 'transit' ? 'Ningún tránsito toca tu ' + body.name + ' ahora.'
        : 'No forma aspectos mayores en esta carta.'
    };
  }

  activeTransits(aspects, byKey) {
    return aspects.slice(0, 5).map(aspect => {
      const transit = byKey.get(aspect.aKey);
      const natal = byKey.get(aspect.bKey);
      const type = this._typeById.get(aspect.type);
      const orb = this.orbText(aspect.orb);
      return {
        transit: transit.name,
        natal: natal.name,
        icon: type.icon,
        orb,
        aria: transit.name + ' en ' + type.name.toLowerCase() + ' con tu ' + natal.name + ', ' + orb,
        pick: () => this.select(transit.key)
      };
    });
  }

  returnSummary(chart, city, year, showHouses) {
    if (!chart) return {
      start: 'Se muestra tu carta natal.',
      details: 'none',
      asc: '',
      sun: ''
    };
    const digits = { timeZone: city.tz, day: 'numeric', month: 'numeric', year: 'numeric',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23' };
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('es-AR', digits).formatToParts(chart.date).map(part => [part.type, part.value])
    );
    const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    const localDate = parts.day + ' ' + months[Number(parts.month) - 1] + ' ' + parts.year;
    const asc = this.astro().fmt(chart.angles.asc);
    const house = chart.houseOfBody.sun;
    return {
      start: 'Tu revolución ' + year + ' empieza el ' + localDate + ' a las ' + parts.hour + ':'
        + parts.minute + ' en ' + city.name + '.',
      details: showHouses ? 'block' : 'none',
      asc: 'El Ascendente del año está en ' + asc.signName + '. Te presentas ' + this._signStyles[asc.sign] + '.',
      sun: 'El Sol en casa ' + house + ' pone el foco en ' + this._houseAreas[house - 1] + '.'
    };
  }

  strip(bodies, selected, columns) {
    return bodies.map((body, index) => {
      const text = body.track === 'angle' || !body.glyph;
      const on = selected === body.key;
      const lastInRow = (index + 1) % columns === 0 || index === bodies.length - 1;
      return {
        mark: text ? body.short : body.glyph,
        markClass: text ? '' : 'glyph',
        markSize: text ? '14px' : '24px',
        name: this._shortNames[body.id] || body.name,
        top: index >= columns ? '1px solid rgba(75,45,66,.38)' : '0',
        degree: body.position.short,
        sign: body.position.glyph,
        house: body.houseLabel,
        retro: body.retro ? 'R' : '',
        rule: lastInRow ? '0' : '1px solid rgba(75,45,66,.38)',
        aria: body.aria,
        bg: on ? '#4B2D42' : 'transparent',
        fg: on ? '#F1C6DA' : '#4B2D42',
        pressed: String(on),
        pick: () => this.select(body.key)
      };
    });
  }

  balance(natal) {
    const signs = natal.slice(0, 10).map(body => this.astro().SIGNS[body.position.sign]);
    const levels = (rows, field) => rows.map(row => {
      const count = signs.filter(sign => sign[field] === row.id).length;
      return { ...row, count, scale: count / 10 };
    });
    const elements = levels(this._elements, 'element');
    const modalities = levels(this._modalities, 'modality');
    const leaders = rows => {
      const max = Math.max(...rows.map(row => row.count));
      return rows.filter(row => row.count === max).map(row => row.phrase);
    };
    const combine = phrases => phrases.length === 1 ? phrases[0]
      : phrases.slice(0, -1).join(', ') + ' y ' + phrases[phrases.length - 1];
    const elementLeaders = leaders(elements);
    const modalityLeaders = leaders(modalities);
    const balanceText = elementLeaders.length === 1 && modalityLeaders.length === 1
      ? 'Domina ' + elementLeaders[0] + ' y ' + modalityLeaders[0] + '.'
      : (elementLeaders.length > 1 ? 'Predominan ' : 'Predomina ') + combine(elementLeaders) + '. '
        + (modalityLeaders.length > 1 ? 'Destacan ' : 'Destaca ') + combine(modalityLeaders) + '.';
    return { elements, modalities, balanceText };
  }

  chip(on) {
    return { pressed: String(on), bg: on ? '#4B2D42' : 'transparent', fg: on ? '#F1C6DA' : '#4B2D42' };
  }

  // El panel para elegir qué puntos se ven y cómo se calculan los nodos, Lilith y las partes.
  // Cada casilla se aplica al momento: rueda, franja, aspectos y lectura.
  pointsPanel(st, showHouses, missing) {
    const astro = this.astro();
    const shown = new Set(st.points);
    const inOrder = ids => astro.POINTS.filter(point => ids.has(point.id)).map(point => point.id);
    const groups = astro.POINT_GROUPS.map(group => {
      const members = astro.POINTS.filter(point => point.group === group.id);
      const all = members.every(point => shown.has(point.id));
      return {
        name: group.name,
        toggleLabel: all ? 'Ninguno' : 'Todos',
        toggleAria: (all ? 'Quitar todos los de ' : 'Mostrar todos los de ') + group.name.toLowerCase(),
        toggle: () => {
          const next = new Set(shown);
          members.forEach(point => (all ? next.delete(point.id) : next.add(point.id)));
          this.setPoints({ points: inOrder(next) });
        },
        items: members.map(point => {
          const on = shown.has(point.id);
          return {
            name: this._shortNames[point.id] || point.name,
            mark: point.glyph || point.short,
            markClass: point.glyph ? 'glyph' : 'abbr',
            markSize: point.glyph ? '14px' : '8.5px',
            checked: String(on),
            box: on ? '#4B2D42' : 'transparent',
            check: on ? '1' : '0',
            dim: on && !showHouses && this._timeBound.has(point.id) ? '.5' : '1',
            pick: () => {
              const next = new Set(shown);
              if (on) next.delete(point.id);
              else next.add(point.id);
              this.setPoints({ points: inOrder(next) });
            }
          };
        })
      };
    });
    const option = (label, field, choices) => ({
      label,
      choices: choices.map(([value, text]) => ({
        label: text,
        ...this.chip(st[field] === value),
        pick: () => this.setPoints({ [field]: value })
      }))
    });
    const notes = [];
    if (!showHouses && st.points.some(id => this._timeBound.has(id))) {
      notes.push('Las partes y el Vértex necesitan la hora de nacimiento.');
    }
    notes.push(missing
      ? 'Para esta fecha no hay datos de asteroides ni centauros: se calculan de 1900 a 2099.'
      : 'Asteroides y centauros: datos de la NASA, de 1900 a 2099.');
    return {
      groups,
      options: [
        option('Nodos', 'nodeType', [['mean', 'Medio'], ['true', 'Verdadero']]),
        option('Lilith', 'lilithType', [['mean', 'Media'], ['true', 'Verdadera']]),
        option('Partes', 'partsMode', [['same', 'Día = noche'], ['reverse', 'Día ≠ noche']])
      ],
      count: shown.size + ' de ' + astro.POINTS.length,
      note: notes.join(' ')
    };
  }

  notice(text) {
    return { text, display: text ? 'block' : 'none' };
  }

  // ---------- Buscador de ciudades ----------
  // Escribes y aparecen las ciudades que coinciden, de todos los países y sin importar tildes ni mayúsculas.
  fold(text) {
    return String(text).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  cleanQuery(text) {
    return this.fold(text).replace(/[^a-z0-9]+/g, ' ').trim();
  }

  // Cada ciudad se prepara una vez: su nombre sin tildes ni signos y, para resaltar lo que coincide,
  // en qué letra del nombre de verdad empieza cada letra de ese nombre limpio.
  cityIndex() {
    if (!this._cityIndex) {
      this._collator = new Intl.Collator('es', { sensitivity: 'base' });
      this._cityIndex = this.astro().cities.map(city => {
        const folded = this.fold(city.name);
        let plain = '';
        const at = [];
        for (let i = 0; i < folded.length; i += 1) {
          const letter = /[a-z0-9]/.test(folded[i]);
          if (!letter && (!plain || plain.endsWith(' '))) continue;
          plain += letter ? folded[i] : ' ';
          at.push(i);
        }
        return { city, plain: plain.trimEnd(), at, aligned: folded.length === city.name.length, country: this.cleanQuery(city.country) };
      });
    }
    return this._cityIndex;
  }

  // Primero la que se llama exactamente así, después las que empiezan así, las que tienen una palabra que empieza así
  // y al final las que lo contienen; en cada grupo, capitales y ciudades grandes antes que los pueblos, y por orden
  // alfabético. «Mérida, ven» busca Mérida solo en los países que empiezan por «ven».
  findCities(text, limit) {
    const [namePart, ...rest] = String(text).split(',');
    const query = this.cleanQuery(namePart);
    const countryQuery = this.cleanQuery(rest.join(' '));
    if (!query) return { list: [], total: 0, query };
    const found = [];
    for (const entry of this.cityIndex()) {
      if (countryQuery && !entry.country.startsWith(countryQuery)) continue;
      let tier;
      let pos;
      if (entry.plain.startsWith(query)) { pos = 0; tier = entry.plain === query ? 0 : 1; }
      else if ((pos = (' ' + entry.plain).indexOf(' ' + query)) >= 0) tier = 2;
      else if ((pos = entry.plain.indexOf(query)) >= 0) tier = 3;
      else continue;
      found.push({ entry, pos, rank: tier * 2 + (entry.city.minor ? 1 : 0) });
    }
    const collator = this._collator;
    found.sort((a, b) => a.rank - b.rank || collator.compare(a.entry.city.name, b.entry.city.name)
      || collator.compare(a.entry.city.country, b.entry.city.country));
    return { list: found.slice(0, limit), total: found.length, query };
  }

  // El nombre partido en tres para poner en negrita lo que coincide con lo escrito.
  cityParts({ entry, pos }, length) {
    const name = entry.city.name;
    if (!entry.aligned || !length) return { before: name, match: '', after: '' };
    const start = entry.at[pos];
    const end = entry.at[pos + length - 1] + 1;
    return { before: name.slice(0, start), match: name.slice(start, end), after: name.slice(end) };
  }

  // En el móvil, con el teclado abierto, el campo suele quedar abajo: si debajo no caben las sugerencias, salen encima.
  cityGoesUp(input) {
    if (typeof window === 'undefined' || !input || typeof input.getBoundingClientRect !== 'function') return false;
    const box = input.getBoundingClientRect();
    const view = window.visualViewport;
    const top = view ? view.offsetTop : 0;
    const below = top + (view ? view.height : window.innerHeight) - box.bottom;
    return below < 280 && box.top - top > below;
  }

  // Lo que la plantilla necesita para un campo de ciudad. Mientras buscas, el campo muestra lo que escribes y la
  // ciudad elegida queda de pista; al salir del campo sin elegir, vuelve la ciudad de antes.
  cityField(field, city, choose, limit) {
    const search = this.state.citySearch;
    const searching = Boolean(search && search.field === field);
    const label = city.name + ', ' + city.country;
    const { list, total, query } = searching ? this.findCities(search.text, limit) : { list: [], total: 0, query: '' };
    const active = list.length ? Math.min(search.active, list.length - 1) : -1;
    const id = 'ciudad-' + field;
    const current = () => {
      const now = this.state.citySearch;
      return now && now.field === field ? now : null;
    };
    const pick = (cityId, event) => {
      choose(cityId);
      this.setState({ citySearch: null });
      // Con el dedo o el ratón, elegir cierra el teclado del móvil; con Intro, el foco se queda en el campo.
      const root = event.type === 'click' && event.target && event.target.getRootNode ? event.target.getRootNode() : null;
      const input = root && root.activeElement;
      if (input && input.blur) input.blur();
    };
    return {
      id, listId: id + '-lista', value: searching ? search.text : label, placeholder: label,
      open: Boolean(query), hasOptions: list.length > 0, expanded: String(list.length > 0),
      activeId: active >= 0 ? id + '-' + active : '',
      popClass: searching && search.up ? 'city-pop up' : 'city-pop',
      options: list.map((item, index) => ({
        id: id + '-' + index, selected: String(index === active), ...this.cityParts(item, query.length),
        country: ', ' + item.entry.city.country,
        pick: event => pick(item.entry.city.id, event)
      })),
      more: total > list.length ? 'Y ' + (total - list.length) + ' más. Sigue escribiendo para afinar.' : '',
      empty: Boolean(query) && !total,
      // Pulsar dentro de la lista no saca el foco del campo (si no, la lista se cerraría antes del clic).
      hold: event => event.preventDefault(),
      focus: () => { if (!current()) this.setState({ citySearch: { field, text: '', active: 0, up: false } }); },
      blur: () => { if (current()) this.setState({ citySearch: null }); },
      type: event => {
        const now = current();
        let text = String(event.target.value ?? '');
        const native = event.nativeEvent;
        if (!now && native && native.inputType) {
          // El campo mostraba la ciudad elegida (por ejemplo, después de elegir con Intro): lo escrito la reemplaza.
          text = typeof native.data === 'string' && /^insert/.test(native.inputType) ? native.data
            : text.includes(label) ? text.replace(label, '') : '';
        }
        const up = now && now.text.trim() ? now.up : this.cityGoesUp(event.target);
        this.setState({ citySearch: { field, text, active: 0, up } });
      },
      keys: event => {
        const now = current();
        if (!now) return;
        if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && list.length) {
          event.preventDefault();
          const step = event.key === 'ArrowDown' ? 1 : list.length - 1;
          this.setState({ citySearch: { ...now, active: (active + step) % list.length } });
        } else if (event.key === 'Enter' && list.length) {
          event.preventDefault();
          pick(list[active].entry.city.id, event);
        } else if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          this.setState({ citySearch: null });
        }
      }
    };
  }

  renderVals() {
    // Los puntos elegidos se leen de lo guardado en cada vuelta: Vínculos los puede haber cambiado.
    const st = { ...this.state, ...this.savedPoints() };
    const fallbackCity = this._cityOptions.find(option => option.id === 'rosario-ar') || this._cityOptions[0];
    const city = this._cityOptions.find(option => option.id === st.cityId) || fallbackCity;
    const returnCity = this._cityOptions.find(option => option.id === (st.returnCityId || st.cityId)) || city;
    const cityLimit = this.props && this.props.layout === 'phone' ? 6 : 8;
    const date = this.dateParts(st.dateStr);
    const time = st.noTime ? { hh: 12, mi: 0 } : this.timeParts(st.timeStr);
    const options = this.chartOptions(st, false);
    const birth = this.localChart('birth', date, time, city, st.system, options);
    const isTransit = st.mode === 'transit';
    const isReturn = st.mode === 'return';
    const transitDate = this.dateParts(st.transitDateStr);
    const transitResult = isTransit
      ? this.localChart('transit', transitDate, { hh: 12, mi: 0 }, this._cityOptions[0], 'placidus', this.chartOptions(st, true))
      : null;
    const solar = isReturn
      ? this.returnChart(birth.chart.positions.sun.lon, st.year, returnCity, st.system, options)
      : null;
    const current = solar || birth.chart;
    const showHouses = !st.noTime;
    // Se calcula todo lo elegido, pero solo se dibuja lo que tiene la casilla marcada (sin hora, ni partes ni Vértex).
    const shown = new Set(st.points);
    const visible = body => shown.has(body.id) && (showHouses || !this._timeBound.has(body.id));
    const natalAll = this.bodies(current, current, showHouses, 'natal');
    const natal = natalAll.filter(visible);
    const transit = isTransit ? this.bodies(transitResult.chart, current, showHouses, 'transit').filter(visible) : [];
    const angles = this.angles(current, showHouses);
    const stripBodies = natal.concat(angles);
    const byKey = new Map(natalAll.concat(angles, transit).map(body => [body.key, body]));
    const visibleKeys = new Set(stripBodies.concat(transit).map(body => body.key));
    const source = isTransit ? this.crossAspects(transitResult.chart, current) : current.aspects;
    const counts = {};
    const aspects = [];
    for (const aspect of source) {
      const aKey = (isTransit ? 'transit:' : 'natal:') + aspect.a;
      const bKey = 'natal:' + aspect.b;
      if (!visibleKeys.has(aKey) || !visibleKeys.has(bKey)) continue;
      counts[aspect.type] = (counts[aspect.type] || 0) + 1;
      if (!st.aspectsOff[aspect.type]) aspects.push({ ...aspect, aKey, bKey });
    }
    // Un punto que se acaba de ocultar deja de estar elegido; el Sol y la Luna siguen a mano desde las tarjetas.
    const pickable = key => visibleKeys.has(key) || key === 'natal:sun' || key === 'natal:moon';
    const selected = st.selected === null && showHouses ? null
      : st.selected && byKey.has(st.selected) && pickable(st.selected) ? st.selected : 'natal:sun';
    const minor = new Set(this.astro().POINTS.filter(point => point.group === 'asteroides' || point.group === 'centauros')
      .map(point => point.id));
    const missing = st.points.some(id => minor.has(id) && (!current.positions[id]
      || (isTransit && !transitResult.chart.positions[id])));
    // En escritorio la franja de posiciones pasa a dos filas cuando hay más de quince casillas.
    const stripRows = Math.max(1, Math.ceil(stripBodies.length / 15));
    const stripColumns = Math.max(1, Math.ceil(stripBodies.length / stripRows));
    const selectedBody = byKey.get(selected === null ? 'angle:asc' : selected);
    const dateError = !date ? 'Escribe una fecha completa' : time ? birth.error : '';
    const timeError = !time ? 'Escribe una hora completa' : '';
    const transitError = !transitDate ? 'Escribe una fecha completa' : isTransit ? transitResult.error : '';
    const fieldStyle = "display:block;width:100%;height:24px;box-sizing:border-box;padding:0 1px;border:0;border-bottom:1.5px solid #4B2D42;border-radius:0;background:transparent;color:#4B2D42;font:16px 'Inter Tight',system-ui,sans-serif;";
    const labelStyle = "display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;";
    const noticeStyle = 'margin:-2px 0 0;color:#7E3D4B;font-size:13px;line-height:1.15;';
    const stepStyle = "display:grid;place-items:center;min-height:28px;padding:0;border:0;background:transparent;color:#4B2D42;cursor:pointer;";
    const modes = [['natal', 'Natal'], ['transit', 'Tránsitos'], ['return', 'Revolución solar']].map(([id, label]) => ({
      ...this.chip(id === st.mode), label,
      pick: () => this.setState(state => ({
        mode: id,
        selected: id !== 'transit' && state.selected && state.selected.startsWith('transit:')
          ? state.selected.replace('transit:', 'natal:') : state.selected
      }))
    }));
    const chips = this._aspectTypes.map(type => ({
      ...this.chip(!st.aspectsOff[type.id]), name: type.name, icon: type.icon, count: counts[type.id] || 0,
      pick: () => this.setState(state => ({
        aspectsOff: { ...state.aspectsOff, [type.id]: !state.aspectsOff[type.id] }
      }))
    }));
    return {
      ...this.balance(natalAll),
      titleName: st.name.trim() ? ' de ' + st.name.trim() : '',
      name: st.name,
      dateStr: st.dateStr,
      timeStr: st.timeStr,
      system: st.system,
      noTime: st.noTime,
      transitDateStr: st.transitDateStr,
      year: st.year,
      dateNotice: this.notice(dateError),
      timeNotice: this.notice(timeError),
      transitNotice: this.notice(transitError),
      returnNotice: this.notice(isReturn && !solar ? 'No hay un retorno solar exacto en ese año.' : ''),
      dateInvalid: String(Boolean(dateError)),
      timeInvalid: String(Boolean(timeError)),
      transitInvalid: String(Boolean(transitError)),
      timePressed: String(st.noTime),
      timeNoteDisplay: st.noTime ? 'block' : 'none',
      timeMark: st.noTime ? '#4B2D42' : 'transparent',
      timeCheck: st.noTime ? '1' : '0',
      atFirstYear: st.year === 1993,
      atLastYear: st.year === 2035,
      prevOpacity: st.year === 1993 ? '.45' : '1',
      nextOpacity: st.year === 2035 ? '.45' : '1',
      fieldStyle,
      labelStyle,
      noticeStyle,
      stepStyle,
      isTransit,
      isReturn,
      cityBox: this.cityField('birth', city, cityId => this.setBirth({ cityId }), cityLimit),
      returnCityBox: this.cityField('return', returnCity, cityId => this.setState({ returnCityId: cityId }), cityLimit),
      modes,
      chips,
      wheel: this.drawWheel(current, showHouses, natal, transit, byKey, aspects, selected),
      cards: this.cards(natalAll, angles, selected, isReturn && Boolean(solar)),
      cardsLabel: isReturn && solar ? 'Sol, Ascendente y Luna de la revolución' : 'Sol, Luna y Ascendente natal',
      reading: this.reading(selectedBody, aspects, byKey),
      activeTransits: isTransit ? this.activeTransits(aspects, byKey) : [],
      transitsEmptyDisplay: aspects.length ? 'none' : 'block',
      returnSummary: this.returnSummary(solar, returnCity, st.year, showHouses),
      strip: this.strip(stripBodies, selected, stripColumns),
      stripColumns,
      stripHeight: stripRows * 110,
      footRow: stripRows * 110 + 20,
      boardHeight: 806 + stripRows * 110 + 20,
      pointsPanel: this.pointsPanel(st, showHouses, missing),
      panes: [
        { label: 'Lectura', ...this.chip(st.pane !== 'points'), pick: () => this.setState({ pane: 'reading' }) },
        { label: 'Puntos (' + shown.size + ')', ...this.chip(st.pane === 'points'), pick: () => this.setState({ pane: 'points' }) }
      ],
      readingPane: st.pane !== 'points',
      pointsPane: st.pane === 'points',
      setName: event => this.setBirth({ name: event.target.value }),
      setDate: event => this.setBirth({ dateStr: event.target.value }),
      setTime: event => this.setBirth({ timeStr: event.target.value }),
      setSystem: event => this.setBirth({ system: event.target.value }),
      setTransitDate: event => this.setState({ transitDateStr: event.target.value }),
      prevYear: () => this.setState(state => ({ year: Math.max(1993, state.year - 1) })),
      nextYear: () => this.setState(state => ({ year: Math.min(2035, state.year + 1) })),
      toggleTime: () => this.setBirth({
        noTime: !st.noTime,
        selected: st.selected === null || st.selected.startsWith('angle:') ? 'natal:sun' : st.selected
      })
    };
  }
}
return Object.assign({"id":"carta","bg":"#F1C6DA","ink":"#2A1520","layouts":[{"w":1280,"h":936,"mobile":false,"css":":host{all:initial;display:block;-webkit-font-smoothing:antialiased}\n.ab-root{background:none!important}.ab-root>.grain{display:none!important}\n:host{margin:0;background:#F1C6DA}\na{color:#4B2D42}\na:hover,.c-chip:hover,.c-row:hover,.c-cell:hover,.c-card:hover{filter:brightness(1.1)}\n.c-chip{transition:background-color .2s,color .2s}\n.c-planet:focus-visible{outline-color:#F2DC8F}\n.c-planet:hover .dot{outline:2px solid #F8E6EE;outline-offset:1px}\n.c-planet[aria-pressed=\"true\"] .dot{box-shadow:0 0 0 2px #4B2D42,0 0 0 4px var(--ring)}\n:focus-visible{outline:2px solid #4B2D42;outline-offset:3px}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}\n}\n.grain{position:absolute;inset:0;pointer-events:none;background-image:url(img/grain.svg);mix-blend-mode:overlay;opacity:.55}\n.glyph{font-family:'Noto Sans Symbols','Apple Symbols','Segoe UI Symbol',sans-serif;font-variant-emoji:text;font-weight:700;line-height:1;font-style:normal}\n.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.city-input{display:block;width:100%;height:24px;box-sizing:border-box;padding:0 1px;border:0;border-bottom:1.5px solid #4B2D42;border-radius:0;background:transparent;color:#4B2D42;font:16px 'Inter Tight',system-ui,sans-serif}\n.city{position:relative}\n.city-input{padding-right:20px;text-overflow:ellipsis}\n.city-input::placeholder{color:#4B2D42;opacity:.5}\n.city-icon{position:absolute;right:2px;bottom:5px;pointer-events:none;color:#4B2D42}\n.city-pop{position:absolute;left:0;width:300px;top:calc(100% + 6px);z-index:30;background:#F8E6EE;color:#4B2D42;border:1.5px solid #4B2D42;box-shadow:3px 3px 0 #4B2D42}\n.city-pop.up{top:auto;bottom:30px}\n.city-list{list-style:none;margin:0;padding:2px 0}\n.city-opt{display:flex;align-items:center;min-height:30px;padding:0 10px;font:15px/1.25 'Inter Tight',system-ui,sans-serif;cursor:pointer}\n.city-opt:hover{background:rgba(75,45,66,.1)}\n.city-opt[aria-selected=\"true\"]{background:#4B2D42;color:#F8E6EE}\n.city-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.city-text b{font-weight:700}\n.city-country{opacity:.72}\n.city-note{margin:0;padding:7px 10px 8px;border-top:1px dashed rgba(75,45,66,.5);font-size:13px;line-height:1.3}\n.abbr{font-family:'Inter Tight',system-ui,sans-serif;font-weight:700;line-height:1;letter-spacing:-.02em;font-style:normal}\n.c-check:hover>span:first-child{background-color:rgba(75,45,66,.18)}\n.c-check[aria-checked=\"true\"]:hover>span:first-child{background-color:#4B2D42;filter:brightness(1.25)}\n.c-link{padding:2px 0;border:0;background:transparent;color:#4B2D42;font:11px/1.25 'Space Mono',monospace;text-decoration:underline;text-underline-offset:2px;cursor:pointer}\n.c-link:hover{text-decoration-thickness:2px}\n","tpl":[{"e":"div","a":[["class","ab-root"],["style",{"p":["position:relative;width:1280px;height:","boardHeight","px;overflow:hidden;display:grid;grid-template-rows:104px 702px ","footRow","px;background:#F1C6DA;color:#4B2D42;font-family:'Inter Tight',system-ui,sans-serif"]}]],"c":["\n",{"e":"div","a":[["class","grain"]],"c":[]},"\n",{"e":"div","a":[["style","position:relative;display:flex;align-items:center;justify-content:space-between;gap:24px;margin:0 28px;border-bottom:1.5px solid #4B2D42"]],"c":["\n",{"e":"h1","a":[["style","margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:52px;line-height:1;font-weight:400;letter-spacing:-.05em"]],"c":[{"t":["Carta natal","titleName",""]}]},"\n",{"e":"div","a":[["role","group"],["aria-label","Modo de la carta"],["style","display:flex;flex:none;gap:6px"]],"c":["\n",{"for":"modes","as":"mode","c":["\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"mode.pick"}],["aria-pressed",{"w":"mode.pressed"}],["style",{"p":["min-height:38px;padding:0 13px;border:1.5px solid #4B2D42;background:","mode.bg",";color:","mode.fg",";font:11px/1.25 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","mode.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"main","a":[["aria-label","Carta astrológica"],["style","position:relative;display:grid;grid-template-columns:110px 230px 560px 300px;column-gap:16px;padding:14px 16px 0;box-sizing:border-box"]],"c":["\n",{"e":"div","a":[["aria-hidden","true"],["style","display:flex;align-items:flex-start;justify-content:center;height:540px;margin-top:37px;overflow:hidden"]],"c":["\n",{"e":"span","a":[["style","writing-mode:vertical-rl;transform:rotate(180deg) scaleX(.78);align-self:center;font-family:'Big Shoulders Display',sans-serif;font-size:190px;font-weight:900;line-height:.78;letter-spacing:-.035em;color:#4B2D42;white-space:nowrap"]],"c":["CARTA"]},"\n"]},"\n",{"e":"section","a":[["aria-label","Datos de la carta y balance"],["style","display:flex;flex-direction:column;gap:4px;min-width:0;min-height:0"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;"]],"c":["Nombre"]},"\n",{"e":"input","a":[["type","text"],["value",{"w":"name"}],["onChange",{"on":"change","w":"setName"}],["style","display:block;width:100%;height:24px;box-sizing:border-box;padding:0 1px;border:0;border-bottom:1.5px solid #4B2D42;border-radius:0;background:transparent;color:#4B2D42;font:16px 'Inter Tight',system-ui,sans-serif;"]],"c":[]},"\n"]},"\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;"]],"c":["Fecha"]},"\n",{"e":"input","a":[["type","date"],["value",{"w":"dateStr"}],["onChange",{"on":"change","w":"setDate"}],["aria-invalid",{"w":"dateInvalid"}],["aria-describedby","carta-fecha-aviso"],["style","display:block;width:100%;height:24px;box-sizing:border-box;padding:0 1px;border:0;border-bottom:1.5px solid #4B2D42;border-radius:0;background:transparent;color:#4B2D42;font:16px 'Inter Tight',system-ui,sans-serif;"]],"c":[]},"\n"]},"\n",{"e":"p","a":[["id","carta-fecha-aviso"],["aria-live","polite"],["style",{"p":["display:","dateNotice.display",";margin:-2px 0 0;color:#7E3D4B;font-size:13px;line-height:1.15;"]}]],"c":[{"t":["","dateNotice.text",""]}]},"\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;"]],"c":["Hora"]},"\n",{"e":"input","a":[["type","time"],["value",{"w":"timeStr"}],["onChange",{"on":"change","w":"setTime"}],["disabled",{"w":"noTime"}],["aria-invalid",{"w":"timeInvalid"}],["aria-describedby","carta-hora-aviso carta-sin-hora"],["style","display:block;width:100%;height:24px;box-sizing:border-box;padding:0 1px;border:0;border-bottom:1.5px solid #4B2D42;border-radius:0;background:transparent;color:#4B2D42;font:16px 'Inter Tight',system-ui,sans-serif;"]],"c":[]},"\n"]},"\n",{"e":"p","a":[["id","carta-hora-aviso"],["aria-live","polite"],["style",{"p":["display:","timeNotice.display",";margin:-2px 0 0;color:#7E3D4B;font-size:13px;line-height:1.15;"]}]],"c":[{"t":["","timeNotice.text",""]}]},"\n",{"e":"div","a":[["class","city"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;"]],"c":["Ciudad"]},"\n",{"e":"input","a":[["type","text"],["class","city-input"],["id",{"w":"cityBox.id"}],["value",{"w":"cityBox.value"}],["placeholder",{"w":"cityBox.placeholder"}],["role","combobox"],["aria-autocomplete","list"],["aria-expanded",{"w":"cityBox.expanded"}],["aria-controls",{"w":"cityBox.listId"}],["aria-activedescendant",{"w":"cityBox.activeId"}],["autocomplete","off"],["autocapitalize","words"],["spellcheck","false"],["enterkeyhint","done"],["onFocus",{"on":"focus","w":"cityBox.focus"}],["onBlur",{"on":"blur","w":"cityBox.blur"}],["onInput",{"on":"input","w":"cityBox.type"}],["onKeyDown",{"on":"keydown","w":"cityBox.keys"}]],"c":[]},"\n"]},"\n",{"e":"svg","a":[["class","city-icon"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"]],"c":[{"e":"circle","a":[["cx","6"],["cy","6"],["r","4.2"]],"c":[]},{"e":"path","a":[["d","M9.2 9.2l3.3 3.3"]],"c":[]}]},"\n",{"if":"cityBox.open","c":["\n",{"e":"div","a":[["class",{"w":"cityBox.popClass"}],["onMouseDown",{"on":"mousedown","w":"cityBox.hold"}]],"c":["\n",{"if":"cityBox.hasOptions","c":["\n",{"e":"ul","a":[["class","city-list"],["role","listbox"],["id",{"w":"cityBox.listId"}],["aria-label","Ciudades que coinciden"]],"c":["\n",{"for":"cityBox.options","as":"o","c":["\n",{"e":"li","a":[["class","city-opt"],["role","option"],["id",{"w":"o.id"}],["aria-selected",{"w":"o.selected"}],["onClick",{"on":"click","w":"o.pick"}]],"c":[{"e":"span","a":[["class","city-text"]],"c":[{"t":["","o.before",""]},{"e":"b","a":[],"c":[{"t":["","o.match",""]}]},{"t":["","o.after",""]},{"e":"span","a":[["class","city-country"]],"c":[{"t":["","o.country",""]}]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"cityBox.more","c":[{"e":"p","a":[["class","city-note"]],"c":[{"t":["","cityBox.more",""]}]}]},"\n",{"if":"cityBox.empty","c":[{"e":"p","a":[["class","city-note"],["role","status"]],"c":["No está en la lista todavía. Elige la ciudad más cercana."]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;"]],"c":["Casas"]},"\n",{"e":"select","a":[["value",{"w":"system"}],["onChange",{"on":"change","w":"setSystem"}],["style","display:block;width:100%;height:24px;box-sizing:border-box;padding:0 1px;border:0;border-bottom:1.5px solid #4B2D42;border-radius:0;background:transparent;color:#4B2D42;font:16px 'Inter Tight',system-ui,sans-serif;"]],"c":["\n",{"e":"option","a":[["value","placidus"]],"c":["Placidus"]},"\n",{"e":"option","a":[["value","whole"]],"c":["Signos enteros"]},"\n",{"e":"option","a":[["value","equal"]],"c":["Casas iguales"]},"\n",{"e":"option","a":[["value","porphyry"]],"c":["Porfirio"]},"\n"]},"\n"]},"\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"toggleTime"}],["aria-pressed",{"w":"timePressed"}],["style","display:flex;align-items:center;align-self:flex-start;gap:8px;min-height:26px;padding:0;border:0;background:transparent;color:#4B2D42;font:500 14px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;width:15px;height:15px;box-sizing:border-box;border:1.5px solid #4B2D42;background:","timeMark",";color:#F1C6DA"]}]],"c":["\n",{"e":"svg","a":[["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["opacity:","timeCheck",""]}]],"c":[{"e":"path","a":[["d","M2.4 6l2.2 2.2 4.8-4.8"]],"c":[]}]},"\n"]},"\nNo sé la hora\n"]},"\n",{"e":"p","a":[["id","carta-sin-hora"],["style",{"p":["display:","timeNoteDisplay",";margin:0;font-size:13px;line-height:1.2"]}]],"c":["Sin hora exacta no hay casas ni Ascendente, y la Luna puede variar unos grados."]},"\n",{"if":"isTransit","c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;"]],"c":["Fecha del tránsito"]},"\n",{"e":"input","a":[["type","date"],["value",{"w":"transitDateStr"}],["onChange",{"on":"change","w":"setTransitDate"}],["aria-invalid",{"w":"transitInvalid"}],["aria-describedby","carta-transito-aviso"],["style","display:block;width:100%;height:24px;box-sizing:border-box;padding:0 1px;border:0;border-bottom:1.5px solid #4B2D42;border-radius:0;background:transparent;color:#4B2D42;font:16px 'Inter Tight',system-ui,sans-serif;"]],"c":[]},"\n"]},"\n",{"e":"p","a":[["id","carta-transito-aviso"],["aria-live","polite"],["style",{"p":["display:","transitNotice.display",";margin:-2px 0 0;color:#7E3D4B;font-size:13px;line-height:1.15;"]}]],"c":[{"t":["","transitNotice.text",""]}]},"\n"]},"\n",{"if":"isReturn","c":["\n",{"e":"div","a":[["style","width:96px"]],"c":["\n",{"e":"span","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;"]],"c":["Año"]},"\n",{"e":"div","a":[["role","group"],["aria-label","Año de la revolución solar"],["style","display:grid;grid-template-columns:20px 1fr 20px;align-items:center;height:24px;box-sizing:border-box;border-bottom:1.5px solid #4B2D42"]],"c":["\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"prevYear"}],["aria-label","Año anterior"],["disabled",{"w":"atFirstYear"}],["style",{"p":["display:grid;place-items:center;height:22px;padding:0;border:0;background:transparent;color:#4B2D42;cursor:pointer;opacity:","prevOpacity",""]}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M8.5 3L4.5 7l4 4"]],"c":[]}]}]},"\n",{"e":"output","a":[["aria-live","polite"],["style","text-align:center;font:16px/1.1 'Inter Tight',system-ui,sans-serif"]],"c":[{"t":["","year",""]}]},"\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"nextYear"}],["aria-label","Año siguiente"],["disabled",{"w":"atLastYear"}],["style",{"p":["display:grid;place-items:center;height:22px;padding:0;border:0;background:transparent;color:#4B2D42;cursor:pointer;opacity:","nextOpacity",""]}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M5.5 3l4 4-4 4"]],"c":[]}]}]},"\n"]},"\n"]},"\n",{"e":"div","a":[["class","city"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;"]],"c":["Ciudad de tu cumpleaños"]},"\n",{"e":"input","a":[["type","text"],["class","city-input"],["id",{"w":"returnCityBox.id"}],["value",{"w":"returnCityBox.value"}],["placeholder",{"w":"returnCityBox.placeholder"}],["role","combobox"],["aria-autocomplete","list"],["aria-expanded",{"w":"returnCityBox.expanded"}],["aria-controls",{"w":"returnCityBox.listId"}],["aria-activedescendant",{"w":"returnCityBox.activeId"}],["autocomplete","off"],["autocapitalize","words"],["spellcheck","false"],["enterkeyhint","done"],["onFocus",{"on":"focus","w":"returnCityBox.focus"}],["onBlur",{"on":"blur","w":"returnCityBox.blur"}],["onInput",{"on":"input","w":"returnCityBox.type"}],["onKeyDown",{"on":"keydown","w":"returnCityBox.keys"}]],"c":[]},"\n"]},"\n",{"e":"svg","a":[["class","city-icon"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"]],"c":[{"e":"circle","a":[["cx","6"],["cy","6"],["r","4.2"]],"c":[]},{"e":"path","a":[["d","M9.2 9.2l3.3 3.3"]],"c":[]}]},"\n",{"if":"returnCityBox.open","c":["\n",{"e":"div","a":[["class",{"w":"returnCityBox.popClass"}],["onMouseDown",{"on":"mousedown","w":"returnCityBox.hold"}]],"c":["\n",{"if":"returnCityBox.hasOptions","c":["\n",{"e":"ul","a":[["class","city-list"],["role","listbox"],["id",{"w":"returnCityBox.listId"}],["aria-label","Ciudades que coinciden"]],"c":["\n",{"for":"returnCityBox.options","as":"o","c":["\n",{"e":"li","a":[["class","city-opt"],["role","option"],["id",{"w":"o.id"}],["aria-selected",{"w":"o.selected"}],["onClick",{"on":"click","w":"o.pick"}]],"c":[{"e":"span","a":[["class","city-text"]],"c":[{"t":["","o.before",""]},{"e":"b","a":[],"c":[{"t":["","o.match",""]}]},{"t":["","o.after",""]},{"e":"span","a":[["class","city-country"]],"c":[{"t":["","o.country",""]}]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"returnCityBox.more","c":[{"e":"p","a":[["class","city-note"]],"c":[{"t":["","returnCityBox.more",""]}]}]},"\n",{"if":"returnCityBox.empty","c":[{"e":"p","a":[["class","city-note"],["role","status"]],"c":["No está en la lista todavía. Elige la ciudad más cercana."]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["aria-live","polite"],["style",{"p":["display:","returnNotice.display",";margin:-2px 0 0;color:#7E3D4B;font-size:13px;line-height:1.15;"]}]],"c":[{"t":["","returnNotice.text",""]}]},"\n"]},"\n",{"e":"div","a":[["role","group"],["aria-labelledby","carta-aspectos"],["style","margin-top:3px;padding-top:9px;border-top:1px solid rgba(75,45,66,.38)"]],"c":["\n",{"e":"h2","a":[["id","carta-aspectos"],["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;margin:0 0 6px"]],"c":["Aspectos"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:1fr 1fr;gap:4px"]],"c":["\n",{"for":"chips","as":"chip","c":["\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"chip.pick"}],["aria-pressed",{"w":"chip.pressed"}],["style",{"p":["display:grid;grid-template-columns:14px 1fr auto;align-items:center;gap:4px;min-height:24px;box-sizing:border-box;padding:0 5px;border:1.5px solid #4B2D42;background:","chip.bg",";color:","chip.fg",";font:600 13px 'Inter Tight',system-ui,sans-serif;text-align:left;cursor:pointer"]}]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"chip.icon"}]],"c":[]}]},"\n",{"e":"span","a":[],"c":[{"t":["","chip.name",""]}]},{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace"]],"c":[{"t":["","chip.count",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["aria-label","Balance de los diez planetas"],["style","padding-top:7px;border-top:1px solid rgba(75,45,66,.38)"]],"c":["\n",{"e":"h2","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;margin:0 0 4px"]],"c":["Elementos"]},"\n",{"for":"elements","as":"item","c":["\n",{"e":"div","a":[["style","display:grid;grid-template-columns:12px 44px 1fr 18px;align-items:center;gap:6px;min-height:15px;font-size:13px"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"item.icon"}]],"c":[]}]},"\n",{"e":"span","a":[],"c":[{"t":["","item.name",""]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","display:block;height:14px;background:rgba(75,45,66,.1)"]],"c":[{"e":"span","a":[["style",{"p":["display:block;height:100%;box-sizing:border-box;border:1px solid #4B2D42;background:","item.color",";transform:scaleX(","item.scale",");transform-origin:left;transition:transform .45s cubic-bezier(.2,.8,.2,1)"]}]],"c":[]}]},"\n",{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace;text-align:right"]],"c":[{"t":["","item.count",""]}]},"\n"]},"\n"]},"\n",{"e":"h2","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;margin:7px 0 4px"]],"c":["Modalidades"]},"\n",{"for":"modalities","as":"item","c":["\n",{"e":"div","a":[["style","display:grid;grid-template-columns:62px 1fr 18px;align-items:center;gap:6px;min-height:15px;font-size:13px"]],"c":["\n",{"e":"span","a":[],"c":[{"t":["","item.name",""]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","display:block;height:14px;background:rgba(75,45,66,.1)"]],"c":[{"e":"span","a":[["style",{"p":["display:block;height:100%;background:#4B2D42;transform:scaleX(","item.scale",");transform-origin:left;transition:transform .45s cubic-bezier(.2,.8,.2,1)"]}]],"c":[]}]},"\n",{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace;text-align:right"]],"c":[{"t":["","item.count",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:6px 0 0;font-size:14px;line-height:1.2;font-weight:600"]],"c":[{"t":["","balanceText",""]}]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-label","Rueda zodiacal"],["style","position:relative;width:540px;height:540px;justify-self:center;margin-top:37px;border-radius:50%;background:#4B2D42;color:#F8E6EE"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","540"],["height","540"],["viewBox","0 0 540 540"],["style","position:absolute;inset:0;pointer-events:none"],["fill","none"]],"c":["\n",{"e":"circle","a":[["cx","270"],["cy","270"],["r",{"w":"wheel.guideR"}],["stroke","#F8E6EE"],["stroke-opacity",".24"],["stroke-width","1"]],"c":[]},"\n",{"e":"circle","a":[["cx","270"],["cy","270"],["r",{"w":"wheel.hubR"}],["stroke","#F8E6EE"],["stroke-opacity",".3"],["stroke-width","1"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.cusps"}],["stroke","#F8E6EE"],["stroke-opacity",".22"],["stroke-width","1"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.axes"}],["stroke","#F8E6EE"],["stroke-opacity",".55"],["stroke-width","1.6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.leaders"}],["stroke","#F8E6EE"],["stroke-opacity",".5"],["stroke-width",".9"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.opposition.dim"}],["stroke","#E5937F"],["stroke-width","2"],["opacity",".12"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.square.dim"}],["stroke","#E5937F"],["stroke-width","1.6"],["stroke-dasharray","6 5"],["opacity",".12"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.trine.dim"}],["stroke","#A9C8D8"],["stroke-width","1.6"],["opacity",".12"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.sextile.dim"}],["stroke","#C2D1A9"],["stroke-width","1.4"],["stroke-dasharray","4 4"],["opacity",".12"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.quincunx.dim"}],["stroke","#F1C6DA"],["stroke-width","1.2"],["stroke-dasharray","1 4"],["opacity",".12"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.opposition.high"}],["stroke","#E5937F"],["stroke-width","2"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.square.high"}],["stroke","#E5937F"],["stroke-width","1.6"],["stroke-dasharray","6 5"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.trine.high"}],["stroke","#A9C8D8"],["stroke-width","1.6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.sextile.high"}],["stroke","#C2D1A9"],["stroke-width","1.4"],["stroke-dasharray","4 4"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.quincunx.high"}],["stroke","#F1C6DA"],["stroke-width","1.2"],["stroke-dasharray","1 4"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.dots.natal"}],["fill","#F8E6EE"],["opacity",".95"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.dots.transit"}],["fill","#F2DC8F"],["opacity",".95"]],"c":[]},"\n"]},"\n",{"e":"div","a":[["aria-hidden","true"],["style",{"p":["position:absolute;inset:0;pointer-events:none;transform:rotate(","wheel.rotation","deg);transition:transform 0.8s cubic-bezier(.2,.8,.2,1)"]}]],"c":["\n",{"e":"svg","a":[["width","540"],["height","540"],["viewBox","0 0 540 540"],["style","position:absolute;inset:0"]],"c":["\n",{"e":"path","a":[["d",{"w":"wheel.ring.fuego"}],["fill","#E5937F"],["stroke","#4B2D42"],["stroke-width","1"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.ring.tierra"}],["fill","#C2D1A9"],["stroke","#4B2D42"],["stroke-width","1"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.ring.aire"}],["fill","#F2DC8F"],["stroke","#4B2D42"],["stroke-width","1"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.ring.agua"}],["fill","#A9C8D8"],["stroke","#4B2D42"],["stroke-width","1"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.ring.ticks"}],["fill","none"],["stroke","#F8E6EE"],["stroke-width","1"],["opacity",".45"]],"c":[]},"\n"]},"\n",{"for":"wheel.signs","as":"sign","c":["\n",{"e":"span","a":[["class","glyph"],["style",{"p":["position:absolute;left:","sign.x","px;top:","sign.y","px;width:30px;height:30px;display:grid;place-items:center;color:#2A1520;font-size:24px;translate:-50% -50%;transform:rotate(","wheel.counterRotation","deg);transition:transform 0.8s cubic-bezier(.2,.8,.2,1)"]}]],"c":[{"t":["","sign.glyph",""]}]},"\n"]},"\n"]},"\n",{"for":"wheel.houseNumbers","as":"house","c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","house.x","px;top:","house.y","px;translate:-50% -50%;pointer-events:none;opacity:.62;font:11px/1 'Space Mono',monospace"]}]],"c":[{"t":["","house.label",""]}]},"\n"]},"\n",{"for":"wheel.axisLabels","as":"axis","c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","axis.x","px;top:","axis.y","px;translate:-50% -50%;pointer-events:none;font:10px/1 'Space Mono',monospace;letter-spacing:.08em"]}]],"c":[{"t":["","axis.label",""]}]},"\n"]},"\n",{"for":"wheel.planets","as":"p","c":["\n",{"e":"div","a":[["style",{"p":["position:absolute;inset:0;z-index:","p.stack",";pointer-events:none;transform:rotate(","p.arm","deg);transition:transform .55s cubic-bezier(.2,.8,.2,1)"]}]],"c":["\n",{"e":"button","a":[["type","button"],["class","c-planet"],["onClick",{"on":"click","w":"p.pick"}],["aria-label",{"w":"p.aria"}],["aria-pressed",{"w":"p.pressed"}],["style",{"p":["position:absolute;left:270px;top:50%;display:grid;place-items:center;width:","p.hit","px;height:","p.hit","px;padding:0;border:0;border-radius:50%;background:transparent;pointer-events:auto;cursor:pointer;transform:translate(calc(-50% - ","p.radius","px),-50%) rotate(","p.counter","deg);transition:transform .55s cubic-bezier(.2,.8,.2,1)"]}]],"c":["\n",{"e":"span","a":[["class","dot"],["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;width:","p.size","px;height:","p.size","px;border-radius:50%;background:","p.bg",";color:#2A1520;--ring:","p.bg",";transition:box-shadow .2s"]}]],"c":[{"e":"span","a":[["class",{"w":"p.markClass"}],["style",{"p":["font-size:","p.font","px"]}]],"c":[{"t":["","p.glyph",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"aside","a":[["aria-label","Lectura y puntos de la carta"],["style","min-width:0;padding-right:4px"]],"c":["\n",{"e":"div","a":[["role","group"],["aria-label","Qué mostrar en esta columna"],["style","display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px"]],"c":["\n",{"for":"panes","as":"pane","c":["\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"pane.pick"}],["aria-pressed",{"w":"pane.pressed"}],["style",{"p":["min-height:32px;padding:0 8px;border:1.5px solid #4B2D42;background:","pane.bg",";color:","pane.fg",";font:11px/1.25 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","pane.label",""]}]},"\n"]},"\n"]},"\n",{"if":"readingPane","c":["\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"cardsLabel"}],["style","display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px"]],"c":["\n",{"for":"cards","as":"card","c":["\n",{"e":"button","a":[["type","button"],["class","c-card"],["onClick",{"on":"click","w":"card.pick"}],["aria-label",{"w":"card.aria"}],["aria-pressed",{"w":"card.pressed"}],["style",{"p":["display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-width:0;aspect-ratio:1;box-sizing:border-box;padding:5px 2px;border:","card.border",";background:","card.bg",";color:#2A1520;cursor:pointer"]}]],"c":["\n",{"e":"span","a":[["style","font:10px/1.2 'Space Mono',monospace;text-transform:uppercase;white-space:nowrap"]],"c":[{"t":["","card.label",""]}]},"\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:34px"]],"c":[{"t":["","card.glyph",""]}]},"\n",{"e":"span","a":[["style","font:600 17px/1.1 'Inter Tight',system-ui,sans-serif"]],"c":[{"t":["","card.sign",""]}]},"\n",{"e":"span","a":[["style","font:11px/1.1 'Space Mono',monospace"]],"c":[{"t":["","card.degree","","card.house",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["aria-live","polite"],["style","margin-top:17px;padding-top:13px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"p","a":[["style",{"p":["display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;display:","reading.transitDisplay",";margin:0 0 5px"]}]],"c":["En tránsito"]},"\n",{"e":"h2","a":[["style","margin:0;font-size:26px;line-height:1.05;font-weight:400;letter-spacing:-.035em"]],"c":[{"t":["","reading.title",""]}]},"\n",{"e":"p","a":[["style","margin:7px 0 0;font-size:16px;line-height:1.29"]],"c":[{"t":["","reading.text",""]}]},"\n",{"e":"div","a":[["style","margin-top:8px"]],"c":["\n",{"for":"reading.aspects","as":"a","c":["\n",{"e":"button","a":[["type","button"],["class","c-row"],["onClick",{"on":"click","w":"a.pick"}],["style","display:grid;grid-template-columns:14px 1fr auto 57px;gap:7px;align-items:center;width:100%;min-height:30px;padding:3px 0;border:0;border-bottom:1px solid rgba(75,45,66,.38);background:transparent;color:#4B2D42;text-align:left;font:500 14px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"a.icon"}]],"c":[]}]},"\n",{"e":"span","a":[],"c":[{"t":["","a.name",""]}]},{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace"]],"c":[{"t":["","a.orb",""]}]},{"e":"span","a":[["style","font-size:12px;text-align:right"]],"c":[{"t":["","a.motion",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style",{"p":["display:","reading.emptyDisplay",";margin:0;font-size:14px"]}]],"c":[{"t":["","reading.emptyText",""]}]},"\n"]},"\n"]},"\n",{"if":"isTransit","c":["\n",{"e":"section","a":[["aria-label","Tránsitos activos"],["style","margin-top:17px;padding-top:10px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"h3","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;margin:0 0 4px"]],"c":["Tránsitos activos"]},"\n",{"for":"activeTransits","as":"a","c":["\n",{"e":"button","a":[["type","button"],["class","c-row"],["onClick",{"on":"click","w":"a.pick"}],["aria-label",{"w":"a.aria"}],["style","display:grid;grid-template-columns:auto 14px 1fr auto;align-items:center;gap:7px;width:100%;min-height:29px;padding:3px 0;border:0;border-bottom:1px solid rgba(75,45,66,.38);background:transparent;color:#4B2D42;text-align:left;font:500 14px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["\n",{"e":"span","a":[],"c":[{"t":["","a.transit",""]}]},"\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"a.icon"}]],"c":[]}]},"\n",{"e":"span","a":[],"c":[{"t":["tu ","a.natal",""]}]},{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace"]],"c":[{"t":["· ","a.orb",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style",{"p":["display:","transitsEmptyDisplay",";margin:0;font-size:14px"]}]],"c":["Sin tránsitos en los aspectos activados."]},"\n"]},"\n"]},"\n",{"if":"isReturn","c":["\n",{"e":"section","a":[["aria-label","Revolución solar"],["style","margin-top:17px;padding-top:10px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"h3","a":[["style","display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;margin:0 0 7px"]],"c":["Revolución solar"]},"\n",{"e":"p","a":[["style","margin:0;font-size:17px;line-height:1.2;font-weight:600"]],"c":[{"t":["","returnSummary.start",""]}]},"\n",{"e":"p","a":[["style",{"p":["display:","returnSummary.details",";margin:7px 0 0;font-size:15px;line-height:1.25"]}]],"c":[{"t":["","returnSummary.asc",""]}]},"\n",{"e":"p","a":[["style",{"p":["display:","returnSummary.details",";margin:7px 0 0;font-size:15px;line-height:1.25"]}]],"c":[{"t":["","returnSummary.sun",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"pointsPane","c":["\n",{"e":"section","a":[["aria-label","Puntos de la carta"]],"c":["\n",{"for":"pointsPanel.groups","as":"g","c":["\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"g.name"}],["style","padding:5px 0 6px;border-top:1px solid rgba(75,45,66,.38)"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:baseline;justify-content:space-between;margin-bottom:2px"]],"c":["\n",{"e":"h3","a":[["style","margin:0;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":[{"t":["","g.name",""]}]},"\n",{"e":"button","a":[["type","button"],["class","c-link"],["onClick",{"on":"click","w":"g.toggle"}],["aria-label",{"w":"g.toggleAria"}]],"c":[{"t":["","g.toggleLabel",""]}]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:1fr 1fr;column-gap:8px"]],"c":["\n",{"for":"g.items","as":"it","c":["\n",{"e":"button","a":[["type","button"],["role","checkbox"],["class","c-check"],["onClick",{"on":"click","w":"it.pick"}],["aria-checked",{"w":"it.checked"}],["style",{"p":["display:flex;align-items:center;gap:7px;min-width:0;min-height:23px;padding:0;border:0;background:transparent;color:#4B2D42;font:500 14px 'Inter Tight',system-ui,sans-serif;text-align:left;cursor:pointer;opacity:","it.dim",""]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;flex:none;width:15px;height:15px;box-sizing:border-box;border:1.5px solid #4B2D42;background:","it.box",";color:#F1C6DA"]}]],"c":[{"e":"svg","a":[["width","11"],["height","11"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.8"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["opacity:","it.check",""]}]],"c":[{"e":"path","a":[["d","M2.4 6l2.2 2.2 4.8-4.8"]],"c":[]}]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","display:grid;place-items:center;flex:none;width:19px;height:19px;border-radius:50%;background:#4B2D42;color:#F8E6EE"]],"c":[{"e":"span","a":[["class",{"w":"it.markClass"}],["style",{"p":["font-size:","it.markSize",""]}]],"c":[{"t":["","it.mark",""]}]}]},"\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","it.name",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;gap:6px;padding-top:8px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"for":"pointsPanel.options","as":"o","c":["\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"o.label"}],["style","display:grid;grid-template-columns:54px 1fr 1fr;align-items:center;gap:6px"]],"c":["\n",{"e":"span","a":[["style","font-size:14px;font-weight:600"]],"c":[{"t":["","o.label",""]}]},"\n",{"for":"o.choices","as":"c","c":["\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"c.pick"}],["aria-pressed",{"w":"c.pressed"}],["style",{"p":["min-height:28px;padding:0 4px;border:1.5px solid #4B2D42;background:","c.bg",";color:","c.fg",";font:10px/1.2 'Space Mono',monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","c.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:2px 0 0;font-size:12.5px;line-height:1.3"]],"c":[{"t":["","pointsPanel.note",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"footer","a":[["aria-label","Posiciones de los cuerpos y los ángulos"],["style",{"p":["position:relative;display:grid;grid-template-columns:repeat(","stripColumns",",minmax(0,1fr));height:","stripHeight","px;box-sizing:border-box;margin:6px 28px 0;border-top:1.5px solid #4B2D42;border-bottom:1.5px solid #4B2D42"]}]],"c":["\n",{"for":"strip","as":"cell","c":["\n",{"e":"button","a":[["type","button"],["class","c-cell"],["onClick",{"on":"click","w":"cell.pick"}],["aria-label",{"w":"cell.aria"}],["aria-pressed",{"w":"cell.pressed"}],["style",{"p":["position:relative;display:grid;grid-template-rows:24px 15px 15px 14px;align-content:center;justify-items:center;gap:3px;min-width:0;padding:5px 2px;border:0;border-right:","cell.rule",";border-top:","cell.top",";background:","cell.bg",";color:","cell.fg",";cursor:pointer"]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["class",{"w":"cell.markClass"}],["style",{"p":["display:grid;place-items:center;align-self:center;font-size:","cell.markSize",""]}]],"c":[{"t":["","cell.mark",""]}]},"\n",{"e":"span","a":[["style","font:600 13px/1.1 'Inter Tight',system-ui,sans-serif;white-space:nowrap"]],"c":[{"t":["","cell.name",""]}]},"\n",{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace;white-space:nowrap"]],"c":[{"t":["","cell.degree"," "]},{"e":"span","a":[["class","glyph"],["style","font-size:13px"]],"c":[{"t":["","cell.sign",""]}]}]},"\n",{"e":"span","a":[["style","font:10px/1 'Space Mono',monospace"]],"c":[{"t":["","cell.house",""]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","position:absolute;top:10px;right:8px;font:11px/1 'Space Mono',monospace"]],"c":[{"t":["","cell.retro",""]}]},"\n"]},"\n"]},"\n"]},"\n"]}]},{"w":390,"h":844,"mobile":true,"css":":host{all:initial;display:block;-webkit-font-smoothing:antialiased}\n.ab-root{background:none!important}.ab-root>.grain{display:none!important}\n:host{margin:0;background:#F1C6DA}\na{color:#4B2D42}\n.c-chip,.c-row,.c-cell,.c-card,.c-sum{transition:background-color .2s,color .2s}\n.c-chip:hover,.c-row:hover,.c-cell:hover,.c-card:hover{filter:brightness(1.1)}\n.c-sum{list-style:none}\n.c-sum::-webkit-details-marker{display:none}\n.c-sum:hover{background-color:rgba(75,45,66,.08)}\n.chev{transition:transform .25s cubic-bezier(.2,.8,.2,1)}\ndetails[open] .chev{transform:rotate(180deg)}\n.field{display:block;width:100%;height:40px;box-sizing:border-box;padding:0 1px;border:0;border-bottom:1.5px solid #4B2D42;border-radius:0;background:transparent;color:#4B2D42;font:16px 'Inter Tight',system-ui,sans-serif}\n.field:disabled{opacity:.45}\n.lbl{display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase}\n.c-planet:focus-visible,.nav-dark:focus-visible{outline-color:#F2DC8F}\n.c-planet:hover .dot{outline:3px solid #F8E6EE;outline-offset:1.5px}\n.c-planet[aria-pressed=\"true\"] .dot{box-shadow:0 0 0 3px #4B2D42,0 0 0 6px var(--ring)}\n.nav-dark:focus-visible{outline-offset:-3px}\n:focus-visible{outline:2px solid #4B2D42;outline-offset:3px}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}\n}\n.grain{position:absolute;inset:0;pointer-events:none;background-image:url(img/grain.svg);mix-blend-mode:overlay;opacity:.55}\n.glyph{font-family:'Noto Sans Symbols','Apple Symbols','Segoe UI Symbol',sans-serif;font-variant-emoji:text;font-weight:700;line-height:1;font-style:normal}\n.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.city{position:relative}\n.city-wide{position:static}\n.city-input{padding-right:28px;text-overflow:ellipsis}\n.city-input::placeholder{color:#4B2D42;opacity:.5}\n.city-icon{position:absolute;right:4px;bottom:13px;pointer-events:none;color:#4B2D42}\n.city-pop{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:30;background:#F8E6EE;color:#4B2D42;border:1.5px solid #4B2D42;box-shadow:3px 3px 0 #4B2D42}\n.city-pop.up{top:auto;bottom:46px}\n.city-list{list-style:none;margin:0;padding:2px 0}\n.city-opt{display:flex;align-items:center;min-height:44px;padding:0 12px;font:16px/1.25 'Inter Tight',system-ui,sans-serif;cursor:pointer}\n.city-opt:hover{background:rgba(75,45,66,.1)}\n.city-opt[aria-selected=\"true\"]{background:#4B2D42;color:#F8E6EE}\n.city-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.city-text b{font-weight:700}\n.city-country{opacity:.72}\n.city-note{margin:0;padding:9px 12px 10px;border-top:1px dashed rgba(75,45,66,.5);font-size:14px;line-height:1.3}\n.abbr{font-family:'Inter Tight',system-ui,sans-serif;font-weight:700;line-height:1;letter-spacing:-.02em;font-style:normal}\n.c-check:active>span:first-child{background-color:rgba(75,45,66,.18)}\n.c-link{min-height:44px;padding:0 2px;border:0;background:transparent;color:#4B2D42;font:12px/1.25 'Space Mono',monospace;text-decoration:underline;text-underline-offset:2px;cursor:pointer}\n","tpl":[{"e":"div","a":[["class","ab-root"],["style","position:relative;width:390px;overflow:clip;display:flex;flex-direction:column;background:#F1C6DA;color:#4B2D42;font-family:'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"div","a":[["class","grain"]],"c":[]},"\n",{"e":"main","a":[["aria-label","Carta astrológica"],["style","position:relative;flex:1 0 auto;padding:16px 18px 30px"]],"c":["\n",{"e":"h1","a":[["style","margin:0;font-size:38px;line-height:1;font-weight:400;letter-spacing:-.05em"]],"c":[{"t":["Carta natal","titleName",""]}]},"\n",{"e":"div","a":[["role","group"],["aria-label","Modo de la carta"],["style","display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:14px"]],"c":["\n",{"for":"modes","as":"mode","c":["\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"mode.pick"}],["aria-pressed",{"w":"mode.pressed"}],["style",{"p":["min-height:46px;padding:2px 4px;border:1.5px solid #4B2D42;background:","mode.bg",";color:","mode.fg",";font:10px/1.3 'Space Mono',monospace;letter-spacing:.1em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","mode.label",""]}]},"\n"]},"\n"]},"\n",{"if":"isTransit","c":["\n",{"e":"label","a":[["style","display:block;margin-top:14px"]],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Fecha del tránsito"]},"\n",{"e":"input","a":[["type","date"],["class","field"],["value",{"w":"transitDateStr"}],["onChange",{"on":"change","w":"setTransitDate"}],["aria-invalid",{"w":"transitInvalid"}],["aria-describedby","carta-m-transito-aviso"]],"c":[]},"\n"]},"\n",{"e":"p","a":[["id","carta-m-transito-aviso"],["aria-live","polite"],["style",{"p":["display:","transitNotice.display",";margin:6px 0 0;color:#7E3D4B;font-size:14px;line-height:1.2"]}]],"c":[{"t":["","transitNotice.text",""]}]},"\n"]},"\n",{"if":"isReturn","c":["\n",{"e":"div","a":[["style","position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:14px;margin-top:14px"]],"c":["\n",{"e":"div","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Año"]},"\n",{"e":"div","a":[["role","group"],["aria-label","Año de la revolución solar"],["style","display:grid;grid-template-columns:40px 1fr 40px;align-items:center;height:40px;border-bottom:1.5px solid #4B2D42"]],"c":["\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"prevYear"}],["aria-label","Año anterior"],["disabled",{"w":"atFirstYear"}],["style",{"p":["display:grid;place-items:center;height:40px;padding:0;border:0;background:transparent;color:#4B2D42;cursor:pointer;opacity:","prevOpacity",""]}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M8.5 3L4.5 7l4 4"]],"c":[]}]}]},"\n",{"e":"output","a":[["aria-live","polite"],["style","text-align:center;font:16px/1.1 'Inter Tight',system-ui,sans-serif"]],"c":[{"t":["","year",""]}]},"\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"nextYear"}],["aria-label","Año siguiente"],["disabled",{"w":"atLastYear"}],["style",{"p":["display:grid;place-items:center;height:40px;padding:0;border:0;background:transparent;color:#4B2D42;cursor:pointer;opacity:","nextOpacity",""]}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M5.5 3l4 4-4 4"]],"c":[]}]}]},"\n"]},"\n"]},"\n",{"e":"div","a":[["class","city city-wide"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Ciudad del cumpleaños"]},"\n",{"e":"input","a":[["type","text"],["class","field city-input"],["id",{"w":"returnCityBox.id"}],["value",{"w":"returnCityBox.value"}],["placeholder",{"w":"returnCityBox.placeholder"}],["role","combobox"],["aria-autocomplete","list"],["aria-expanded",{"w":"returnCityBox.expanded"}],["aria-controls",{"w":"returnCityBox.listId"}],["aria-activedescendant",{"w":"returnCityBox.activeId"}],["autocomplete","off"],["autocapitalize","words"],["spellcheck","false"],["enterkeyhint","done"],["onFocus",{"on":"focus","w":"returnCityBox.focus"}],["onBlur",{"on":"blur","w":"returnCityBox.blur"}],["onInput",{"on":"input","w":"returnCityBox.type"}],["onKeyDown",{"on":"keydown","w":"returnCityBox.keys"}]],"c":[]},"\n"]},"\n",{"e":"svg","a":[["class","city-icon"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"]],"c":[{"e":"circle","a":[["cx","6"],["cy","6"],["r","4.2"]],"c":[]},{"e":"path","a":[["d","M9.2 9.2l3.3 3.3"]],"c":[]}]},"\n",{"if":"returnCityBox.open","c":["\n",{"e":"div","a":[["class",{"w":"returnCityBox.popClass"}],["onMouseDown",{"on":"mousedown","w":"returnCityBox.hold"}]],"c":["\n",{"if":"returnCityBox.hasOptions","c":["\n",{"e":"ul","a":[["class","city-list"],["role","listbox"],["id",{"w":"returnCityBox.listId"}],["aria-label","Ciudades que coinciden"]],"c":["\n",{"for":"returnCityBox.options","as":"o","c":["\n",{"e":"li","a":[["class","city-opt"],["role","option"],["id",{"w":"o.id"}],["aria-selected",{"w":"o.selected"}],["onClick",{"on":"click","w":"o.pick"}]],"c":[{"e":"span","a":[["class","city-text"]],"c":[{"t":["","o.before",""]},{"e":"b","a":[],"c":[{"t":["","o.match",""]}]},{"t":["","o.after",""]},{"e":"span","a":[["class","city-country"]],"c":[{"t":["","o.country",""]}]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"returnCityBox.more","c":[{"e":"p","a":[["class","city-note"]],"c":[{"t":["","returnCityBox.more",""]}]}]},"\n",{"if":"returnCityBox.empty","c":[{"e":"p","a":[["class","city-note"],["role","status"]],"c":["No está en la lista todavía. Elige la ciudad más cercana."]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["aria-live","polite"],["style",{"p":["display:","returnNotice.display",";margin:6px 0 0;color:#7E3D4B;font-size:14px;line-height:1.2"]}]],"c":[{"t":["","returnNotice.text",""]}]},"\n"]},"\n",{"e":"details","a":[["style","margin-top:14px;border-top:1.5px solid #4B2D42;border-bottom:1.5px solid #4B2D42"]],"c":["\n",{"e":"summary","a":[["class","c-sum"],["style","display:flex;align-items:center;gap:10px;min-height:50px;padding:0 2px;cursor:pointer"]],"c":["\n",{"e":"span","a":[["style","font-size:16px;font-weight:600"]],"c":["Datos de nacimiento"]},"\n",{"e":"span","a":[["style","margin-left:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:11px 'Space Mono',monospace;letter-spacing:.06em"]],"c":[{"t":["","name",""]}]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","flex:none"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;gap:14px;padding:4px 2px 18px"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Nombre"]},"\n",{"e":"input","a":[["type","text"],["class","field"],["value",{"w":"name"}],["onChange",{"on":"change","w":"setName"}]],"c":[]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:14px"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Fecha"]},"\n",{"e":"input","a":[["type","date"],["class","field"],["value",{"w":"dateStr"}],["onChange",{"on":"change","w":"setDate"}],["aria-invalid",{"w":"dateInvalid"}],["aria-describedby","carta-m-fecha-aviso"]],"c":[]},"\n"]},"\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Hora"]},"\n",{"e":"input","a":[["type","time"],["class","field"],["value",{"w":"timeStr"}],["onChange",{"on":"change","w":"setTime"}],["disabled",{"w":"noTime"}],["aria-invalid",{"w":"timeInvalid"}],["aria-describedby","carta-m-hora-aviso carta-m-sin-hora"]],"c":[]},"\n"]},"\n"]},"\n",{"e":"p","a":[["id","carta-m-fecha-aviso"],["aria-live","polite"],["style",{"p":["display:","dateNotice.display",";margin:-6px 0 0;color:#7E3D4B;font-size:14px;line-height:1.2"]}]],"c":[{"t":["","dateNotice.text",""]}]},"\n",{"e":"p","a":[["id","carta-m-hora-aviso"],["aria-live","polite"],["style",{"p":["display:","timeNotice.display",";margin:-6px 0 0;color:#7E3D4B;font-size:14px;line-height:1.2"]}]],"c":[{"t":["","timeNotice.text",""]}]},"\n",{"e":"div","a":[["class","city"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Ciudad"]},"\n",{"e":"input","a":[["type","text"],["class","field city-input"],["id",{"w":"cityBox.id"}],["value",{"w":"cityBox.value"}],["placeholder",{"w":"cityBox.placeholder"}],["role","combobox"],["aria-autocomplete","list"],["aria-expanded",{"w":"cityBox.expanded"}],["aria-controls",{"w":"cityBox.listId"}],["aria-activedescendant",{"w":"cityBox.activeId"}],["autocomplete","off"],["autocapitalize","words"],["spellcheck","false"],["enterkeyhint","done"],["onFocus",{"on":"focus","w":"cityBox.focus"}],["onBlur",{"on":"blur","w":"cityBox.blur"}],["onInput",{"on":"input","w":"cityBox.type"}],["onKeyDown",{"on":"keydown","w":"cityBox.keys"}]],"c":[]},"\n"]},"\n",{"e":"svg","a":[["class","city-icon"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"]],"c":[{"e":"circle","a":[["cx","6"],["cy","6"],["r","4.2"]],"c":[]},{"e":"path","a":[["d","M9.2 9.2l3.3 3.3"]],"c":[]}]},"\n",{"if":"cityBox.open","c":["\n",{"e":"div","a":[["class",{"w":"cityBox.popClass"}],["onMouseDown",{"on":"mousedown","w":"cityBox.hold"}]],"c":["\n",{"if":"cityBox.hasOptions","c":["\n",{"e":"ul","a":[["class","city-list"],["role","listbox"],["id",{"w":"cityBox.listId"}],["aria-label","Ciudades que coinciden"]],"c":["\n",{"for":"cityBox.options","as":"o","c":["\n",{"e":"li","a":[["class","city-opt"],["role","option"],["id",{"w":"o.id"}],["aria-selected",{"w":"o.selected"}],["onClick",{"on":"click","w":"o.pick"}]],"c":[{"e":"span","a":[["class","city-text"]],"c":[{"t":["","o.before",""]},{"e":"b","a":[],"c":[{"t":["","o.match",""]}]},{"t":["","o.after",""]},{"e":"span","a":[["class","city-country"]],"c":[{"t":["","o.country",""]}]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"cityBox.more","c":[{"e":"p","a":[["class","city-note"]],"c":[{"t":["","cityBox.more",""]}]}]},"\n",{"if":"cityBox.empty","c":[{"e":"p","a":[["class","city-note"],["role","status"]],"c":["No está en la lista todavía. Elige la ciudad más cercana."]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Casas"]},"\n",{"e":"select","a":[["class","field"],["value",{"w":"system"}],["onChange",{"on":"change","w":"setSystem"}]],"c":["\n",{"e":"option","a":[["value","placidus"]],"c":["Placidus"]},"\n",{"e":"option","a":[["value","whole"]],"c":["Signos enteros"]},"\n",{"e":"option","a":[["value","equal"]],"c":["Casas iguales"]},"\n",{"e":"option","a":[["value","porphyry"]],"c":["Porfirio"]},"\n"]},"\n"]},"\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"toggleTime"}],["aria-pressed",{"w":"timePressed"}],["style","display:flex;align-items:center;align-self:flex-start;gap:10px;min-height:44px;padding:0;border:0;background:transparent;color:#4B2D42;font:500 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;width:20px;height:20px;box-sizing:border-box;border:1.5px solid #4B2D42;background:","timeMark",";color:#F1C6DA"]}]],"c":["\n",{"e":"svg","a":[["width","14"],["height","14"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["opacity:","timeCheck",""]}]],"c":[{"e":"path","a":[["d","M2.4 6l2.2 2.2 4.8-4.8"]],"c":[]}]},"\n"]},"\nNo sé la hora\n"]},"\n",{"e":"p","a":[["id","carta-m-sin-hora"],["style",{"p":["display:","timeNoteDisplay",";margin:-8px 0 0;font-size:14px;line-height:1.25"]}]],"c":["Sin hora exacta no hay casas ni Ascendente, y la Luna puede variar unos grados."]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1.5px solid #4B2D42"]],"c":["\n",{"e":"summary","a":[["class","c-sum"],["style","display:flex;align-items:center;gap:10px;min-height:50px;padding:0 2px;cursor:pointer"]],"c":["\n",{"e":"span","a":[["style","font-size:16px;font-weight:600"]],"c":["Puntos de la carta"]},"\n",{"e":"span","a":[["style","margin-left:auto;font:11px 'Space Mono',monospace;letter-spacing:.06em;white-space:nowrap"]],"c":[{"t":["","pointsPanel.count",""]}]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","flex:none"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"e":"div","a":[["style","padding:0 2px 16px"]],"c":["\n",{"for":"pointsPanel.groups","as":"g","c":["\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"g.name"}],["style","padding-bottom:6px"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:center;justify-content:space-between"]],"c":["\n",{"e":"h3","a":[["class","lbl"],["style","margin:0"]],"c":[{"t":["","g.name",""]}]},"\n",{"e":"button","a":[["type","button"],["class","c-link"],["onClick",{"on":"click","w":"g.toggle"}],["aria-label",{"w":"g.toggleAria"}]],"c":[{"t":["","g.toggleLabel",""]}]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:1fr 1fr;column-gap:10px"]],"c":["\n",{"for":"g.items","as":"it","c":["\n",{"e":"button","a":[["type","button"],["role","checkbox"],["class","c-check"],["onClick",{"on":"click","w":"it.pick"}],["aria-checked",{"w":"it.checked"}],["style",{"p":["display:flex;align-items:center;gap:9px;min-width:0;min-height:44px;padding:0;border:0;background:transparent;color:#4B2D42;font:500 15px 'Inter Tight',system-ui,sans-serif;text-align:left;cursor:pointer;opacity:","it.dim",""]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;flex:none;width:20px;height:20px;box-sizing:border-box;border:1.5px solid #4B2D42;background:","it.box",";color:#F1C6DA"]}]],"c":[{"e":"svg","a":[["width","14"],["height","14"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["opacity:","it.check",""]}]],"c":[{"e":"path","a":[["d","M2.4 6l2.2 2.2 4.8-4.8"]],"c":[]}]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","display:grid;place-items:center;flex:none;width:24px;height:24px;border-radius:50%;background:#4B2D42;color:#F8E6EE"]],"c":[{"e":"span","a":[["class",{"w":"it.markClass"}],["style",{"p":["font-size:","it.markSize",";zoom:1.15"]}]],"c":[{"t":["","it.mark",""]}]}]},"\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","it.name",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;gap:12px;padding-top:12px;border-top:1px solid rgba(75,45,66,.38)"]],"c":["\n",{"for":"pointsPanel.options","as":"o","c":["\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"o.label"}]],"c":["\n",{"e":"span","a":[["class","lbl"],["style","margin-bottom:6px"]],"c":[{"t":["","o.label",""]}]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:1fr 1fr;gap:6px"]],"c":["\n",{"for":"o.choices","as":"c","c":["\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"c.pick"}],["aria-pressed",{"w":"c.pressed"}],["style",{"p":["min-height:44px;padding:0 6px;border:1.5px solid #4B2D42;background:","c.bg",";color:","c.fg",";font:11px/1.2 'Space Mono',monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","c.label",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:0;font-size:14px;line-height:1.3"]],"c":[{"t":["","pointsPanel.note",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-label","Rueda zodiacal"],["style","position:relative;width:354px;height:354px;margin-top:22px"]],"c":["\n",{"e":"div","a":[["style","position:absolute;left:0;top:0;width:540px;height:540px;border-radius:50%;background:#4B2D42;color:#F8E6EE;transform:scale(.6556);transform-origin:0 0"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","540"],["height","540"],["viewBox","0 0 540 540"],["style","position:absolute;inset:0;pointer-events:none"],["fill","none"]],"c":["\n",{"e":"circle","a":[["cx","270"],["cy","270"],["r",{"w":"wheel.guideR"}],["stroke","#F8E6EE"],["stroke-opacity",".24"],["stroke-width","1.4"]],"c":[]},"\n",{"e":"circle","a":[["cx","270"],["cy","270"],["r",{"w":"wheel.hubR"}],["stroke","#F8E6EE"],["stroke-opacity",".3"],["stroke-width","1.4"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.cusps"}],["stroke","#F8E6EE"],["stroke-opacity",".22"],["stroke-width","1.4"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.axes"}],["stroke","#F8E6EE"],["stroke-opacity",".55"],["stroke-width","2.4"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.leaders"}],["stroke","#F8E6EE"],["stroke-opacity",".5"],["stroke-width","1.3"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.opposition.dim"}],["stroke","#E5937F"],["stroke-width","2.8"],["opacity",".12"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.square.dim"}],["stroke","#E5937F"],["stroke-width","2.2"],["stroke-dasharray","6 5"],["opacity",".12"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.trine.dim"}],["stroke","#A9C8D8"],["stroke-width","2.2"],["opacity",".12"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.sextile.dim"}],["stroke","#C2D1A9"],["stroke-width","2"],["stroke-dasharray","4 4"],["opacity",".12"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.quincunx.dim"}],["stroke","#F1C6DA"],["stroke-width","1.7"],["stroke-dasharray","1 4"],["opacity",".12"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.opposition.high"}],["stroke","#E5937F"],["stroke-width","2.8"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.square.high"}],["stroke","#E5937F"],["stroke-width","2.2"],["stroke-dasharray","6 5"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.trine.high"}],["stroke","#A9C8D8"],["stroke-width","2.2"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.sextile.high"}],["stroke","#C2D1A9"],["stroke-width","2"],["stroke-dasharray","4 4"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.lines.quincunx.high"}],["stroke","#F1C6DA"],["stroke-width","1.7"],["stroke-dasharray","1 4"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.dots.natal"}],["fill","#F8E6EE"],["opacity",".95"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.dots.transit"}],["fill","#F2DC8F"],["opacity",".95"]],"c":[]},"\n"]},"\n",{"e":"div","a":[["aria-hidden","true"],["style",{"p":["position:absolute;inset:0;pointer-events:none;transform:rotate(","wheel.rotation","deg);transition:transform 0.8s cubic-bezier(.2,.8,.2,1)"]}]],"c":["\n",{"e":"svg","a":[["width","540"],["height","540"],["viewBox","0 0 540 540"],["style","position:absolute;inset:0"]],"c":["\n",{"e":"path","a":[["d",{"w":"wheel.ring.fuego"}],["fill","#E5937F"],["stroke","#4B2D42"],["stroke-width","1.4"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.ring.tierra"}],["fill","#C2D1A9"],["stroke","#4B2D42"],["stroke-width","1.4"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.ring.aire"}],["fill","#F2DC8F"],["stroke","#4B2D42"],["stroke-width","1.4"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.ring.agua"}],["fill","#A9C8D8"],["stroke","#4B2D42"],["stroke-width","1.4"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.ring.ticks"}],["fill","none"],["stroke","#F8E6EE"],["stroke-width","1.4"],["opacity",".45"]],"c":[]},"\n"]},"\n",{"for":"wheel.signs","as":"sign","c":["\n",{"e":"span","a":[["class","glyph"],["style",{"p":["position:absolute;left:","sign.x","px;top:","sign.y","px;width:30px;height:30px;display:grid;place-items:center;color:#2A1520;font-size:27px;translate:-50% -50%;transform:rotate(","wheel.counterRotation","deg);transition:transform 0.8s cubic-bezier(.2,.8,.2,1)"]}]],"c":[{"t":["","sign.glyph",""]}]},"\n"]},"\n"]},"\n",{"for":"wheel.houseNumbers","as":"house","c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","house.x","px;top:","house.y","px;translate:-50% -50%;pointer-events:none;opacity:.62;font:12.5px/1 'Space Mono',monospace"]}]],"c":[{"t":["","house.label",""]}]},"\n"]},"\n",{"for":"wheel.axisLabels","as":"axis","c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","axis.x","px;top:","axis.y","px;translate:-50% -50%;pointer-events:none;font:12.5px/1 'Space Mono',monospace;letter-spacing:.06em"]}]],"c":[{"t":["","axis.label",""]}]},"\n"]},"\n",{"for":"wheel.planets","as":"p","c":["\n",{"e":"div","a":[["style",{"p":["position:absolute;inset:0;z-index:","p.stack",";pointer-events:none;transform:rotate(","p.arm","deg);transition:transform .55s cubic-bezier(.2,.8,.2,1)"]}]],"c":["\n",{"e":"button","a":[["type","button"],["class","c-planet"],["onClick",{"on":"click","w":"p.pick"}],["aria-label",{"w":"p.aria"}],["aria-pressed",{"w":"p.pressed"}],["style",{"p":["position:absolute;left:270px;top:50%;display:grid;place-items:center;width:","p.hit","px;height:","p.hit","px;padding:0;border:0;border-radius:50%;background:transparent;pointer-events:auto;cursor:pointer;transform:translate(calc(-50% - ","p.radius","px),-50%) rotate(","p.counter","deg);transition:transform .55s cubic-bezier(.2,.8,.2,1)"]}]],"c":["\n",{"e":"span","a":[["class","dot"],["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;width:","p.size","px;height:","p.size","px;border-radius:50%;background:","p.bg",";color:#2A1520;--ring:","p.bg",";transition:box-shadow .2s"]}]],"c":[{"e":"span","a":[["class",{"w":"p.markClass"}],["style",{"p":["font-size:","p.font","px"]}]],"c":[{"t":["","p.glyph",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-label","Lectura de la carta"],["style","margin-top:20px"]],"c":["\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"cardsLabel"}],["style","display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px"]],"c":["\n",{"for":"cards","as":"card","c":["\n",{"e":"button","a":[["type","button"],["class","c-card"],["onClick",{"on":"click","w":"card.pick"}],["aria-label",{"w":"card.aria"}],["aria-pressed",{"w":"card.pressed"}],["style",{"p":["display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;aspect-ratio:1;box-sizing:border-box;padding:6px 2px;border:","card.border",";background:","card.bg",";color:#2A1520;cursor:pointer"]}]],"c":["\n",{"e":"span","a":[["style","font:10px/1.2 'Space Mono',monospace;text-transform:uppercase;white-space:nowrap"]],"c":[{"t":["","card.label",""]}]},"\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:36px"]],"c":[{"t":["","card.glyph",""]}]},"\n",{"e":"span","a":[["style","font:600 17px/1.1 'Inter Tight',system-ui,sans-serif"]],"c":[{"t":["","card.sign",""]}]},"\n",{"e":"span","a":[["style","font:11px/1.1 'Space Mono',monospace"]],"c":[{"t":["","card.degree","","card.house",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["aria-live","polite"],["style","margin-top:18px;padding-top:14px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"p","a":[["style",{"p":["display:","reading.transitDisplay",";margin:0 0 6px;font:11px/1.25 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase"]}]],"c":["En tránsito"]},"\n",{"e":"h2","a":[["style","margin:0;font-size:28px;line-height:1.05;font-weight:400;letter-spacing:-.035em"]],"c":[{"t":["","reading.title",""]}]},"\n",{"e":"p","a":[["style","margin:8px 0 0;font-size:16px;line-height:1.35"]],"c":[{"t":["","reading.text",""]}]},"\n",{"e":"div","a":[["style","margin-top:10px;border-top:1px solid rgba(75,45,66,.38)"]],"c":["\n",{"for":"reading.aspects","as":"a","c":["\n",{"e":"button","a":[["type","button"],["class","c-row"],["onClick",{"on":"click","w":"a.pick"}],["style","display:grid;grid-template-columns:14px 1fr auto auto;gap:8px;align-items:center;width:100%;min-height:44px;padding:4px 0;border:0;border-bottom:1px solid rgba(75,45,66,.38);background:transparent;color:#4B2D42;text-align:left;font:500 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"a.icon"}]],"c":[]}]},"\n",{"e":"span","a":[],"c":[{"t":["","a.name",""]}]},{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace"]],"c":[{"t":["","a.orb",""]}]},{"e":"span","a":[["style","font-size:12px;text-align:right"]],"c":[{"t":["","a.motion",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style",{"p":["display:","reading.emptyDisplay",";margin:0;padding:12px 0;font-size:15px"]}]],"c":[{"t":["","reading.emptyText",""]}]},"\n"]},"\n"]},"\n",{"if":"isTransit","c":["\n",{"e":"section","a":[["aria-label","Tránsitos activos"],["style","margin-top:20px;padding-top:12px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"h3","a":[["class","lbl"],["style","margin:0 0 6px"]],"c":["Tránsitos activos"]},"\n",{"for":"activeTransits","as":"a","c":["\n",{"e":"button","a":[["type","button"],["class","c-row"],["onClick",{"on":"click","w":"a.pick"}],["aria-label",{"w":"a.aria"}],["style","display:grid;grid-template-columns:auto 14px 1fr auto;align-items:center;gap:8px;width:100%;min-height:44px;padding:4px 0;border:0;border-bottom:1px solid rgba(75,45,66,.38);background:transparent;color:#4B2D42;text-align:left;font:500 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["\n",{"e":"span","a":[],"c":[{"t":["","a.transit",""]}]},"\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"a.icon"}]],"c":[]}]},"\n",{"e":"span","a":[],"c":[{"t":["tu ","a.natal",""]}]},{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace"]],"c":[{"t":["","a.orb",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style",{"p":["display:","transitsEmptyDisplay",";margin:0;padding:12px 0;font-size:15px"]}]],"c":["Sin tránsitos en los aspectos activados."]},"\n"]},"\n"]},"\n",{"if":"isReturn","c":["\n",{"e":"section","a":[["aria-label","Revolución solar"],["style","margin-top:20px;padding-top:12px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"h3","a":[["class","lbl"],["style","margin:0 0 8px"]],"c":["Revolución solar"]},"\n",{"e":"p","a":[["style","margin:0;font-size:17px;line-height:1.25;font-weight:600"]],"c":[{"t":["","returnSummary.start",""]}]},"\n",{"e":"p","a":[["style",{"p":["display:","returnSummary.details",";margin:8px 0 0;font-size:16px;line-height:1.3"]}]],"c":[{"t":["","returnSummary.asc",""]}]},"\n",{"e":"p","a":[["style",{"p":["display:","returnSummary.details",";margin:8px 0 0;font-size:16px;line-height:1.3"]}]],"c":[{"t":["","returnSummary.sun",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-labelledby","carta-m-pos"],["style","margin-top:26px"]],"c":["\n",{"e":"h2","a":[["id","carta-m-pos"],["class","lbl"],["style","margin:0 0 8px"]],"c":["Posiciones"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1.5px solid #4B2D42;border-left:1px solid rgba(75,45,66,.38)"]],"c":["\n",{"for":"strip","as":"cell","c":["\n",{"e":"button","a":[["type","button"],["class","c-cell"],["onClick",{"on":"click","w":"cell.pick"}],["aria-label",{"w":"cell.aria"}],["aria-pressed",{"w":"cell.pressed"}],["style",{"p":["position:relative;display:grid;grid-template-rows:26px 15px 15px 13px;align-content:center;justify-items:center;gap:3px;min-width:0;min-height:92px;padding:8px 2px;border:0;border-right:1px solid rgba(75,45,66,.38);border-bottom:1px solid rgba(75,45,66,.38);background:","cell.bg",";color:","cell.fg",";cursor:pointer"]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["class",{"w":"cell.markClass"}],["style",{"p":["display:grid;place-items:center;align-self:center;font-size:","cell.markSize",""]}]],"c":[{"t":["","cell.mark",""]}]},"\n",{"e":"span","a":[["style","font:600 13px/1.1 'Inter Tight',system-ui,sans-serif;white-space:nowrap"]],"c":[{"t":["","cell.name",""]}]},"\n",{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace;white-space:nowrap"]],"c":[{"t":["","cell.degree"," "]},{"e":"span","a":[["class","glyph"],["style","font-size:13px"]],"c":[{"t":["","cell.sign",""]}]}]},"\n",{"e":"span","a":[["style","font:10px/1 'Space Mono',monospace"]],"c":[{"t":["","cell.house",""]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","position:absolute;top:7px;right:7px;font:11px/1 'Space Mono',monospace"]],"c":[{"t":["","cell.retro",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-label","Aspectos y balance"],["style","margin-top:26px"]],"c":["\n",{"e":"div","a":[["role","group"],["aria-labelledby","carta-m-aspectos"]],"c":["\n",{"e":"h2","a":[["id","carta-m-aspectos"],["class","lbl"],["style","margin:0 0 8px"]],"c":["Aspectos que se ven en la rueda"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:1fr 1fr;gap:6px"]],"c":["\n",{"for":"chips","as":"chip","c":["\n",{"e":"button","a":[["type","button"],["class","c-chip"],["onClick",{"on":"click","w":"chip.pick"}],["aria-pressed",{"w":"chip.pressed"}],["style",{"p":["display:grid;grid-template-columns:14px 1fr auto;align-items:center;gap:6px;min-height:44px;box-sizing:border-box;padding:0 10px;border:1.5px solid #4B2D42;background:","chip.bg",";color:","chip.fg",";font:600 14px 'Inter Tight',system-ui,sans-serif;text-align:left;cursor:pointer"]}]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"chip.icon"}]],"c":[]}]},"\n",{"e":"span","a":[],"c":[{"t":["","chip.name",""]}]},{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace"]],"c":[{"t":["","chip.count",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["aria-label","Balance de los diez planetas"],["style","margin-top:22px;padding-top:12px;border-top:1.5px solid #4B2D42"]],"c":["\n",{"e":"h2","a":[["class","lbl"],["style","margin:0 0 8px"]],"c":["Elementos"]},"\n",{"for":"elements","as":"item","c":["\n",{"e":"div","a":[["style","display:grid;grid-template-columns:14px 56px 1fr 22px;align-items:center;gap:8px;min-height:26px;font-size:15px"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","13"],["height","13"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"item.icon"}]],"c":[]}]},"\n",{"e":"span","a":[],"c":[{"t":["","item.name",""]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","display:block;height:16px;background:rgba(75,45,66,.1)"]],"c":[{"e":"span","a":[["style",{"p":["display:block;height:100%;box-sizing:border-box;border:1px solid #4B2D42;background:","item.color",";transform:scaleX(","item.scale",");transform-origin:left;transition:transform .45s cubic-bezier(.2,.8,.2,1)"]}]],"c":[]}]},"\n",{"e":"span","a":[["style","font:12px/1 'Space Mono',monospace;text-align:right"]],"c":[{"t":["","item.count",""]}]},"\n"]},"\n"]},"\n",{"e":"h2","a":[["class","lbl"],["style","margin:14px 0 8px"]],"c":["Modalidades"]},"\n",{"for":"modalities","as":"item","c":["\n",{"e":"div","a":[["style","display:grid;grid-template-columns:78px 1fr 22px;align-items:center;gap:8px;min-height:26px;font-size:15px"]],"c":["\n",{"e":"span","a":[],"c":[{"t":["","item.name",""]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","display:block;height:16px;background:rgba(75,45,66,.1)"]],"c":[{"e":"span","a":[["style",{"p":["display:block;height:100%;background:#4B2D42;transform:scaleX(","item.scale",");transform-origin:left;transition:transform .45s cubic-bezier(.2,.8,.2,1)"]}]],"c":[]}]},"\n",{"e":"span","a":[["style","font:12px/1 'Space Mono',monospace;text-align:right"]],"c":[{"t":["","item.count",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:12px 0 0;font-size:16px;line-height:1.3;font-weight:600"]],"c":[{"t":["","balanceText",""]}]},"\n"]},"\n"]},"\n"]},"\n"]}]}]}, {
  Logic: Component
});
})();

ASTRO_BOARDS["vinculos"] = (function () {
class Component extends DCLogic {
  static makeAstroEngine() { return makeAstro(); }

  constructor(props) {
    super(props);
    // filter: cuadro elegido (armonía, tensión… o un elemento en la compuesta); focus: planeta tocado en la rueda;
    // open: aspecto o planeta desplegado en la lista; more: lista completa en vez de los primeros.
    // citySearch: la búsqueda de ciudad en curso (en qué persona, lo escrito, la sugerencia marcada y si sale encima).
    this.state = { mode: 'sin', swapped: false, filter: null, focus: null, open: null, more: false, citySearch: null };
    this._defaultPeople = {
      a: { name: 'Martina', dateStr: '1992-03-14', timeStr: '08:30', cityId: 'rosario-ar', noTime: false },
      b: { name: 'Joaquín', dateStr: '1990-09-02', timeStr: '22:15', cityId: 'montevideo-uy', noTime: false }
    };
    this._localCharts = { a: {}, b: {} };
    const cities = this.astro().cities;
    this._cities = new Map(cities.map(city => [city.id, city]));
    this._rotations = new Map();
    // El orden de siempre (Sol, Luna, Mercurio…) y después los puntos, como en Carta.
    const points = this.astro().POINTS;
    this._order = points.map(point => point.id);
    this._points = Object.fromEntries(points.map(point => [point.id, point]));
    this._planetIds = new Set(points.filter(point => point.group === 'planetas').map(point => point.id));
    this._classic = new Set(this.astro().BODIES.map(body => body.id));
    this._colors = { a: '#F8E6EE', b: '#F2DC8F', composite: '#F8E6EE' };
    // Puntos que dependen de la hora y el lugar: sin hora de nacimiento no se calculan.
    this._timeBound = new Set(['fortune', 'misfortune', 'vertex']);
    // Nombres en femenino («la Venus compuesta», «retrógrada») y temas de la relación en singular («choca con»).
    this._feminine = new Set(['moon', 'venus', 'lilith', 'fortune', 'misfortune', 'ceres', 'pallas', 'juno', 'vesta', 'psyche', 'chariklo', 'eris']);
    this._singular = new Set(['sun', 'moon', 'mercury', 'node', 'southnode', 'lilith', 'fortune', 'ceres', 'pallas', 'vesta', 'psyche', 'pholus', 'chariklo', 'eris']);
    this._shortNames = { node: 'Nodo norte', fortune: 'Fortuna', misfortune: 'Infortunio' };
    this._kickers = { planetas: 'Planeta', puntos: 'Punto', asteroides: 'Asteroide', centauros: 'Centauro' };
    this._houseAreas = [
      'la identidad y el cuerpo', 'el dinero y lo que se valora', 'la comunicación y el entorno cercano',
      'el hogar y las raíces', 'la creatividad, el juego y el romance', 'la rutina, el trabajo diario y la salud',
      'la pareja y los socios', 'la intimidad, lo compartido y las crisis', 'los viajes, los estudios y las creencias',
      'la vocación y la imagen pública', 'las amistades y los proyectos', 'lo oculto, el descanso y lo que no se dice'
    ];
    // Frases cortas por si faltan los textos largos de js/data-vinculos.js (por ejemplo, en el lienzo).
    this._signStyles = [
      'de forma directa, impulsiva y valiente', 'con calma, constancia y sensualidad', 'con curiosidad, rapidez y ganas de conversar',
      'con sensibilidad, memoria y ganas de cuidar', 'con calidez, orgullo y ganas de brillar', 'con detalle, método y espíritu de servicio',
      'buscando equilibrio, belleza y acuerdos', 'con intensidad, profundidad y control', 'con entusiasmo, humor y sed de sentido',
      'con ambición, paciencia y responsabilidad', 'con originalidad, distancia y sentido de grupo', 'con empatía, imaginación y entrega'
    ];
    this._functions = {
      sun: ['la identidad de %s', 'la identidad de la relación'],
      moon: ['las emociones de %s', 'su clima emocional'],
      mercury: ['cómo se comunica %s', 'la manera de hablar y entenderse'],
      venus: ['cómo ama %s', 'el afecto y el placer compartido'],
      mars: ['cómo desea y actúa %s', 'el deseo y la iniciativa'],
      jupiter: ['cómo crece %s', 'la confianza y las ganas de crecer'],
      saturn: ['los límites de %s', 'los compromisos y los límites'],
      uranus: ['la libertad que busca %s', 'la libertad y los cambios'],
      neptune: ['lo que inspira a %s', 'los sueños y la idealización'],
      pluto: ['lo que transforma a %s', 'la intensidad y las crisis que transforman'],
      // Los puntos no tienen textos largos: llevan además de qué hablan, para su lectura en el signo.
      node: ['el rumbo de crecimiento de %s', 'el rumbo de crecimiento de la relación', 'hacia dónde empuja el crecimiento'],
      southnode: ['lo que %s ya trae aprendido', 'lo que ya traen aprendido', 'lo que ya se sabe hacer y se tiende a repetir por costumbre'],
      lilith: ['lo indómito de %s', 'lo indómito de la relación', 'lo que no se deja domesticar: el deseo propio y lo que se aprendió a callar'],
      fortune: ['el bienestar de %s', 'el bienestar compartido', 'dónde el bienestar llega con más facilidad'],
      misfortune: ['lo que a %s se le traba', 'los tropiezos que se repiten', 'dónde las cosas se traban y piden paciencia'],
      vertex: ['lo que el destino le acerca a %s', 'los encuentros que parecen destino', 'los encuentros que parecen cosa del destino'],
      ceres: ['la forma de cuidar de %s', 'el cuidado mutuo', 'cómo se cuida, se nutre y se deja cuidar'],
      pallas: ['la inteligencia práctica de %s', 'la inteligencia práctica en común', 'la inteligencia práctica y la forma de resolver'],
      juno: ['lo que %s busca en un compromiso', 'el compromiso y la lealtad', 'lo que se busca en un compromiso de pareja'],
      vesta: ['la devoción de %s', 'la devoción por lo que cuidan juntos', 'aquello a lo que se entrega con devoción'],
      psyche: ['la sensibilidad de %s para conectar', 'la conexión de alma a alma', 'la sensibilidad para conectar de alma a alma'],
      eros: ['el deseo apasionado de %s', 'el deseo y la pasión', 'el deseo y lo que apasiona'],
      icarus: ['el impulso de %s de ir más allá', 'las ganas de ir más allá', 'las ganas de ir más allá y el riesgo de pasarse'],
      chiron: ['la herida de %s', 'las heridas y la forma de sanarlas', 'la herida más honda y el don de acompañar a sanar'],
      pholus: ['lo que %s destapa sin querer', 'lo pequeño que desata cambios grandes', 'lo pequeño que desata cambios grandes'],
      nessus: ['lo que %s aprende a cortar', 'los excesos que conviene cortar', 'los excesos y abusos heredados que toca cortar'],
      chariklo: ['el respeto de %s por el espacio ajeno', 'el respeto por el espacio de cada quien', 'cómo se cuidan los límites y el espacio de los demás'],
      eris: ['la rebeldía de %s', 'lo que reclama su lugar', 'lo que reclama su lugar aunque despierte discordia']
    };
    this._verbs = {
      conjuncion: ['funden su energía', 'se funden y se potencian'],
      armonia: ['fluyen sin esfuerzo', 'se apoyan sin esfuerzo'],
      tension: ['chocan y los obligan a moverse', 'se tensan y piden ajustes']
    };
    this._aspectIcons = {
      conjunction: 'M9.5 4.5 13 1M10.5 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
      opposition: 'M5.4 8.6 8.6 5.4M6 10.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M13 3.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
      square: 'M2.5 2.5h9v9h-9Z',
      trine: 'M7 2 12.5 11.5h-11Z',
      sextile: 'M7 1.5v11M2.2 4.25l9.6 5.5m0-5.5-9.6 5.5'
    };
    this._aspectGlyphs = { conjunction: '☌', opposition: '☍', square: '□', trine: '△', sextile: '⚹' };
    // Cómo se dibuja cada aspecto en la rueda.
    this._lineStyles = {
      opposition: { stroke: '#E5937F', dash: 'none' },
      square: { stroke: '#E5937F', dash: '5 4' },
      trine: { stroke: '#A9C8D8', dash: 'none' },
      sextile: { stroke: '#C2D1A9', dash: '3 3' }
    };
    this._typeNotes = {
      conjunction: 'Es una conjunción: los dos planetas ocupan casi el mismo punto, así que sus temas se mezclan y se notan mucho.',
      sextile: 'Es un sextil: una afinidad suave, que rinde cuando la usan a propósito.',
      trine: 'Es un trígono: el apoyo sale solo, casi sin esfuerzo, y por eso mismo conviene no darlo por sentado.',
      square: 'Es una cuadratura: los roces se repiten hasta que encuentran una forma nueva de hacer las cosas.',
      opposition: 'Es una oposición: cada quien se ubica en un extremo; hay atracción y espejo, y el trabajo es encontrar el punto medio.'
    };
    this._categoryOrder = ['armonia', 'tension', 'fusion', 'chispa'];
    this._categories = {
      armonia: {
        label: 'Armonía', bg: '#A9C8D8', ink: '#2A1520',
        text: 'Trígonos y sextiles: los puntos donde se entienden sin esfuerzo y donde la relación descansa. Son el apoyo con el que cuentan cuando lo demás se complica.'
      },
      tension: {
        label: 'Tensión', bg: '#4B2D42', ink: '#F8E6EE',
        text: 'Cuadraturas y oposiciones: los roces, las diferencias y también la atracción por contraste. Piden trabajo, y a la vez son lo que hace crecer el vínculo y lo mantiene vivo.'
      },
      fusion: {
        label: 'Fusión', bg: '#F2DC8F', ink: '#2A1520',
        text: 'Conjunciones: un planeta de cada persona en el mismo punto. Lo que tocan se vuelve intenso y central en la relación, para bien o para mal según los planetas.'
      },
      chispa: {
        label: 'Chispa', bg: '#F1C6DA', ink: '#2A1520',
        text: 'Contactos de Venus o Marte con el Sol, la Luna, Venus o Marte de la otra persona: la atracción, el deseo y la química, sean armónicos o tensos.'
      }
    };
    this._elementOrder = ['fuego', 'tierra', 'aire', 'agua'];
    this._elements = {
      fuego: {
        label: 'Fuego', bg: '#E5937F', icon: 'M6 1.5L11 10.5H1Z',
        text: 'El fuego habla de entusiasmo, iniciativa y pasión: las ganas de vivir cosas y de ir por ellas.',
        many: 'Hay mucho fuego: una relación con empuje y ganas de aventura, que se enciende rápido y también se impacienta. Le hacen bien las metas en común y los desafíos.',
        some: 'El fuego está presente: hay entusiasmo y empuje cuando hace falta, sin que la relación viva acelerada.',
        none: 'Hay poco fuego: a la relación le puede costar arrancar o entusiasmarse. Les ayuda proponer planes, juegos y desafíos que la enciendan.'
      },
      tierra: {
        label: 'Tierra', bg: '#C2D1A9', icon: 'M1 1.5h10L6 10.5ZM3.2 5h5.6',
        text: 'La tierra habla de lo práctico y lo concreto: el cuerpo, el dinero, las rutinas y lo que se construye con constancia.',
        many: 'Hay mucha tierra: una relación estable y práctica, que se demuestra con hechos y proyectos materiales. El riesgo es la rigidez o una rutina sin sorpresas.',
        some: 'La tierra está presente: hay sentido práctico para sostener lo que construyen.',
        none: 'Hay poca tierra: lo cotidiano, el dinero o los planes concretos pueden quedar en el aire. Les ayuda acordar rutinas y objetivos que se puedan tocar.'
      },
      aire: {
        label: 'Aire', bg: '#F2DC8F', icon: 'M6 1.5L11 10.5H1ZM2.8 7h6.4',
        text: 'El aire habla de las ideas, la conversación y la amistad: entenderse, compartir puntos de vista y tener espacio.',
        many: 'Hay mucho aire: una relación de diálogo, curiosidad y libertad, muy cercana a la amistad. Puede quedarse en la cabeza y costarle bajar a las emociones.',
        some: 'El aire está presente: hay diálogo y ganas de entenderse.',
        none: 'Hay poco aire: hablar de lo que pasa no sale solo. Les ayuda poner en palabras lo que sienten y tomar distancia para ver las cosas con perspectiva.'
      },
      agua: {
        label: 'Agua', bg: '#A9C8D8', icon: 'M1 1.5h10L6 10.5Z',
        text: 'El agua habla de las emociones, la intuición y la intimidad: lo que se siente sin decirlo.',
        many: 'Hay mucha agua: una relación emocional, intuitiva y profunda, con empatía y memoria afectiva. Puede volverse sensible a los cambios de ánimo y costarle poner límites.',
        some: 'El agua está presente: hay sensibilidad y cuidado mutuo.',
        none: 'Hay poca agua: las emociones pueden quedar sin decir. Les ayuda crear momentos de intimidad y preguntarse cómo están.'
      }
    };
    /* ---------- Afinidad por área (sinastría) y tipo de vínculo (compuesta) ---------- */
    // Los porcentajes salen siempre de los mismos cuerpos (los planetas, el nodo y algunos puntos de apoyo),
    // se vean o no en la rueda: así no cambian al elegir qué puntos mirar.
    this._areaExtras = ['southnode', 'lilith', 'juno', 'ceres', 'pallas', 'vesta', 'eros', 'psyche', 'chiron'];
    this._sensitive = new Set(['node', 'southnode', 'lilith', 'fortune', 'misfortune', 'vertex']);
    this._slow = new Set(['uranus', 'neptune', 'pluto', 'chiron', 'pholus', 'nessus', 'chariklo', 'eris']);
    this._angleNames = { asc: 'Ascendente', dsc: 'Descendente', mc: 'Medio Cielo', ic: 'Fondo del Cielo' };
    this._aspectPhrases = { conjunction: 'en conjunción con', sextile: 'en sextil con', square: 'en cuadratura con', trine: 'en trígono con', opposition: 'en oposición a' };
    this._areaOrder = ['amor', 'pasion', 'amistad', 'comunicacion', 'trabajo', 'convivencia', 'compromiso', 'crecimiento'];
    this._areas = {
      amor: {
        label: 'Amor', phrase: 'el amor',
        about: 'El afecto, la ternura y las ganas de estar cerca: sobre todo el Sol, la Luna y Venus de cada quien.',
        high: 'Hay mucho afecto entre sus cartas: se quieren con facilidad y cada quien se siente bien recibido por el otro. Es una base cálida para cualquier vínculo cercano.',
        mid: 'Hay cariño y puntos de encuentro, aunque no todo sale solo: el afecto crece cuando se dan tiempo y gestos concretos.',
        low: 'El afecto no es lo que más se enciende entre sus cartas. Puede haber otras cosas fuertes, como la amistad o los proyectos; el cariño, si lo buscan, se construye con presencia y detalles.',
        ask: '¿Con qué gesto sientes más el cariño de la otra persona?'
      },
      pasion: {
        label: 'Pasión', phrase: 'la pasión',
        about: 'La atracción y la química: Marte, Venus y Plutón, que también suman cuando rozan.',
        high: 'Hay mucha química: la atracción se nota y se renueva, incluso en los roces. Es un motor poderoso que pide hablar con honestidad de lo que cada quien desea.',
        mid: 'Hay chispa, sin que domine el vínculo: la atracción aparece y se enciende más con novedad y juego.',
        low: 'La química no es lo central entre sus cartas. Si es una pareja, la atracción puede nacer de la complicidad, el humor o la admiración, y crece con intención.',
        ask: '¿Qué los hace tener ganas de estar cerca?'
      },
      amistad: {
        label: 'Amistad', phrase: 'la amistad',
        about: 'La complicidad, el humor y el gusto de pasar tiempo juntos: el Sol, Júpiter, Mercurio y Urano.',
        high: 'Se llevan como buenos amigos: se divierten, se entienden y se dan espacio. Esa complicidad sostiene cualquier otro vínculo que tengan.',
        mid: 'Hay buena sintonía y temas en común; la amistad crece con planes compartidos y tiempo de calidad.',
        low: 'La amistad no sale sola: sus ritmos y sus gustos van por caminos distintos. Encontrar un plan o una pasión en común ayuda mucho.',
        ask: '¿Qué plan disfrutan los dos sin tener que negociarlo?'
      },
      comunicacion: {
        label: 'Comunicación', phrase: 'la comunicación',
        about: 'Cómo se hablan y se entienden: sobre todo Mercurio, con el Sol y la Luna.',
        high: 'Se entienden con facilidad: las conversaciones fluyen y las ideas de uno encienden las del otro.',
        mid: 'Se entienden, aunque a veces hablan idiomas distintos: ayuda preguntar en vez de suponer.',
        low: 'Hablar no siempre es fácil entre ustedes: piensan y se expresan a ritmos distintos. Les sirve escuchar hasta el final y confirmar lo que entendieron.',
        ask: '¿De qué tema podrían hablar horas?'
      },
      trabajo: {
        label: 'Trabajo', phrase: 'el trabajo',
        about: 'Cómo colaboran y sacan adelante proyectos: Saturno, Marte, el Sol, Mercurio y Palas.',
        high: 'Hacen buen equipo: se reparten las tareas con naturalidad, se exigen lo justo y cumplen. Es una muy buena base para emprender o trabajar juntos.',
        mid: 'Pueden trabajar juntos si acuerdan roles y tiempos: cada quien aporta algo distinto.',
        low: 'Trabajar juntos les puede costar: tienen ritmos y prioridades distintas. Funciona mejor con roles muy claros y acuerdos por escrito.',
        ask: '¿Qué proyecto pequeño podrían sacar adelante juntos este mes?'
      },
      convivencia: {
        label: 'Convivencia', phrase: 'la convivencia',
        about: 'El día a día, el hogar y la familia: la Luna, Saturno y Ceres.',
        high: 'La vida cotidiana fluye: necesitan cosas parecidas y cada quien se siente en casa con el otro.',
        mid: 'Pueden convivir bien si acuerdan costumbres y espacios: lo cotidiano pide algo de ajuste.',
        low: 'El día a día puede ser el terreno más difícil: necesitan cosas distintas para estar a gusto. Conviene hablar de rutinas, espacios y tiempos antes de que se vuelvan roces.',
        ask: '¿Qué necesita cada quien para sentirse en casa?'
      },
      compromiso: {
        label: 'Compromiso', phrase: 'el compromiso',
        about: 'La estabilidad y las ganas de durar: Saturno, Juno, el Descendente y los nodos.',
        high: 'Hay ganas de durar: el vínculo tiene peso, lealtad y sentido de futuro.',
        mid: 'El compromiso es posible, pero se construye paso a paso, con acuerdos claros.',
        low: 'El compromiso no es lo que más se activa: el vínculo vive más del presente que de los planes a largo plazo. Si quieren durar, conviene hablar de qué espera cada quien.',
        ask: '¿Cómo se imaginan este vínculo dentro de cinco años?'
      },
      crecimiento: {
        label: 'Crecimiento', phrase: 'el crecimiento',
        about: 'Lo que aprenden el uno del otro, también en los roces: Júpiter, los nodos, Plutón y Quirón.',
        high: 'Es un vínculo que transforma: cada quien saca lo mejor, y a veces lo más difícil, del otro, y los dos cambian.',
        mid: 'Aprenden cosas el uno del otro, sobre todo cuando atraviesan juntos algún desafío.',
        low: 'El vínculo no empuja a grandes cambios: es más un lugar donde estar que un camino de transformación. Eso también tiene su valor.',
        ask: '¿Qué aprendiste de la otra persona que no habrías aprendido sola o solo?'
      }
    };
    // Qué suma cada aspecto en cada área: [en armonía (trígono, sextil), en conjunción, en tensión (cuadratura, oposición)].
    // En la pasión y el crecimiento la tensión también suma: el roce enciende y hace crecer.
    const personal = ['sun', 'moon', 'mercury', 'venus', 'mars'];
    const areaRules = [
      [['sun'], ['moon'], { amor: [1, 1, -.3], convivencia: [1, 1, -.6], compromiso: [.8, .9, -.2], amistad: [.5, .5, -.3] }],
      [['moon'], ['moon'], { convivencia: [1, .9, -.7], amor: [.5, .5, -.3], amistad: [.4, .4, -.3] }],
      [['sun'], ['sun'], { amistad: [.9, .7, -.5], trabajo: [.4, .4, -.3], crecimiento: [.2, .3, .3] }],
      [['venus'], ['mars'], { pasion: [1, 1.1, .9], amor: [.6, .7, .1] }],
      [['venus'], ['venus'], { amor: [.8, .8, -.3], amistad: [.6, .6, -.2] }],
      [['mars'], ['mars'], { pasion: [.6, .6, .4], trabajo: [.5, .4, -.6] }],
      [['sun'], ['venus'], { amor: [1, 1, -.2], amistad: [.5, .5, -.1] }],
      [['moon'], ['venus'], { amor: [1, 1, -.2], convivencia: [.7, .7, -.3] }],
      [['sun'], ['mars'], { pasion: [.7, .8, .5], trabajo: [.6, .5, -.5], amistad: [.3, .2, -.4] }],
      [['moon'], ['mars'], { pasion: [.6, .6, .5], convivencia: [.2, 0, -.8] }],
      [['mercury'], ['mercury'], { comunicacion: [1, 1, -.8], amistad: [.4, .4, -.3], trabajo: [.3, .3, -.3] }],
      [['mercury'], ['sun'], { comunicacion: [.8, .9, -.5], amistad: [.3, .3, -.2] }],
      [['mercury'], ['moon'], { comunicacion: [.8, .8, -.6], convivencia: [.3, .3, -.3] }],
      [['mercury'], ['venus'], { comunicacion: [.6, .6, -.3], amor: [.3, .3, -.1], amistad: [.4, .4, -.1] }],
      [['mercury'], ['mars'], { comunicacion: [.5, .4, -.8], trabajo: [.5, .4, -.4] }],
      [['mercury'], ['jupiter'], { comunicacion: [.7, .7, -.2], crecimiento: [.5, .5, .2], amistad: [.4, .4, -.1] }],
      [['mercury'], ['saturn'], { comunicacion: [.4, .2, -.7], trabajo: [.8, .6, -.4] }],
      [['mercury'], ['uranus'], { comunicacion: [.6, .5, -.4], amistad: [.6, .5, 0] }],
      [['mercury'], ['neptune'], { comunicacion: [.3, .1, -.6], crecimiento: [.3, .3, .1] }],
      [['mercury'], ['pluto'], { comunicacion: [.3, .3, -.5], crecimiento: [.4, .4, .3] }],
      [['jupiter'], ['sun'], { amistad: [.9, .9, .3], crecimiento: [.8, .8, .4], amor: [.3, .3, 0], trabajo: [.3, .3, -.1] }],
      [['jupiter'], ['moon'], { convivencia: [.6, .6, .1], amistad: [.7, .7, .2], amor: [.3, .3, 0] }],
      [['jupiter'], ['venus'], { amor: [.7, .8, .2], amistad: [.7, .7, .2], pasion: [.2, .2, .2] }],
      [['jupiter'], ['mars'], { trabajo: [.7, .6, -.1], amistad: [.4, .4, .1], pasion: [.3, .3, .2] }],
      [['jupiter'], ['jupiter'], { amistad: [.3, .3, 0], crecimiento: [.3, .3, .1] }],
      [['saturn'], ['sun'], { compromiso: [.9, .8, .2], trabajo: [.8, .7, -.3], amistad: [.1, 0, -.4], amor: [.1, 0, -.4] }],
      [['saturn'], ['moon'], { compromiso: [.8, .7, .1], convivencia: [.5, .2, -.7], amor: [.1, -.1, -.5] }],
      [['saturn'], ['venus'], { compromiso: [1, .9, .3], amor: [.2, 0, -.6], pasion: [0, -.2, -.3] }],
      [['saturn'], ['mars'], { trabajo: [.7, .3, -.7], pasion: [0, -.2, -.4] }],
      [['saturn'], ['jupiter'], { trabajo: [.6, .5, -.3], crecimiento: [.3, .3, .2] }],
      [['saturn'], ['saturn'], { compromiso: [.4, .3, -.3], trabajo: [.3, .3, -.3] }],
      [['uranus'], ['sun', 'moon'], { amistad: [.5, .4, .2], crecimiento: [.3, .3, .3], compromiso: [-.1, -.3, -.5] }],
      [['uranus'], ['venus', 'mars'], { pasion: [.4, .6, .5], amistad: [.5, .4, .2], compromiso: [-.1, -.3, -.5] }],
      [['neptune'], ['sun', 'moon', 'venus'], { amor: [.6, .6, -.1], crecimiento: [.6, .6, .3], compromiso: [0, -.1, -.4] }],
      [['neptune'], ['mars'], { pasion: [.4, .4, .1], trabajo: [0, -.2, -.4] }],
      [['pluto'], ['sun', 'moon'], { crecimiento: [.6, .8, .7], compromiso: [.3, .4, .1], convivencia: [.1, 0, -.4] }],
      [['pluto'], ['venus', 'mars'], { pasion: [.6, .9, .8], crecimiento: [.5, .6, .5], amor: [.2, .3, -.2] }],
      [['node'], personal.concat(['jupiter', 'saturn']), { crecimiento: [0, .9, 0], compromiso: [0, .4, 0] }],
      [['southnode'], personal.concat(['saturn']), { crecimiento: [0, .7, 0], compromiso: [0, .3, 0], convivencia: [0, .2, 0] }],
      [['juno'], ['sun', 'moon', 'venus', 'mars'], { compromiso: [.3, .9, .1], amor: [.2, .4, 0] }],
      [['ceres'], ['sun', 'moon', 'venus'], { convivencia: [.3, .8, -.1] }],
      [['pallas'], ['sun', 'mercury', 'mars', 'saturn'], { trabajo: [.3, .7, 0], comunicacion: [.2, .3, 0] }],
      [['vesta'], ['sun', 'moon', 'mars', 'saturn'], { trabajo: [.2, .5, 0], compromiso: [.2, .4, 0] }],
      [['eros'], ['sun', 'moon', 'venus', 'mars'], { pasion: [.3, .9, .3] }],
      [['psyche'], ['sun', 'moon', 'venus'], { amor: [.3, .6, 0], crecimiento: [.1, .3, 0] }],
      [['chiron'], personal, { crecimiento: [.4, .7, .5], convivencia: [0, 0, -.2] }],
      [['lilith'], ['sun', 'moon', 'venus', 'mars'], { pasion: [0, .7, 0] }],
      [['vertex'], ['sun', 'moon', 'venus', 'mars'], { compromiso: [0, .5, 0], crecimiento: [0, .6, 0], amor: [0, .4, 0] }]
    ];
    this._areaRules = new Map();
    for (const [left, right, weights] of areaRules) {
      for (const x of left) for (const y of right) {
        this._areaRules.set(x + '|' + y, weights);
        this._areaRules.set(y + '|' + x, weights);
      }
    }
    // Un planeta sobre un ángulo de la otra persona (con su hora de nacimiento).
    this._angleRules = {
      asc: { sun: { amistad: .5, amor: .4 }, moon: { convivencia: .4, amor: .4 }, venus: { amor: .6, pasion: .3 }, mars: { pasion: .6 }, mercury: { comunicacion: .4, amistad: .3 }, jupiter: { amistad: .5, crecimiento: .3 }, saturn: { compromiso: .4, trabajo: .3 } },
      dsc: { sun: { compromiso: .7, amor: .4 }, moon: { compromiso: .5, amor: .4 }, venus: { amor: .6, compromiso: .5 }, mars: { pasion: .5, compromiso: .2 }, jupiter: { compromiso: .4, amistad: .3 }, saturn: { compromiso: .9 }, juno: { compromiso: .8 } },
      mc: { sun: { trabajo: .7 }, mercury: { trabajo: .4, comunicacion: .2 }, mars: { trabajo: .6 }, jupiter: { trabajo: .6, crecimiento: .3 }, saturn: { trabajo: .8, compromiso: .2 } },
      ic: { sun: { convivencia: .5 }, moon: { convivencia: .8 }, venus: { convivencia: .5, amor: .2 }, saturn: { convivencia: .4, compromiso: .4 }, ceres: { convivencia: .6 } }
    };
    // Los planetas de una persona en las casas de la otra. Se resta lo que daría una casa cualquiera,
    // para que una carta con hora no salga más alta que una sin hora.
    this._visitors = { sun: 1, moon: 1, venus: 1, mercury: .7, mars: .8, jupiter: .6, saturn: .6 };
    this._houseRules = this.centered([
      { amistad: .25, amor: .2, pasion: .2 }, { convivencia: .2, trabajo: .2 }, { comunicacion: .45, amistad: .2 },
      { convivencia: .45, compromiso: .15 }, { amor: .4, pasion: .3, amistad: .15 }, { trabajo: .4, convivencia: .1 },
      { compromiso: .45, amor: .25 }, { pasion: .35, crecimiento: .25 }, { crecimiento: .4, amistad: .1, comunicacion: .1 },
      { trabajo: .45, compromiso: .1 }, { amistad: .45, crecimiento: .05 }, { crecimiento: .3, amor: .1 }
    ], this._areaOrder);
    // Pares de planetas en signos del mismo elemento, afines (fuego y aire, tierra y agua) o que chocan.
    this._signRules = [
      ['moon', 'moon', { convivencia: .6, amor: .2 }],
      ['sun', 'sun', { amistad: .5 }],
      ['mercury', 'mercury', { comunicacion: .7 }],
      ['venus', 'mars', { pasion: .5 }],
      ['venus', 'venus', { amor: .4 }],
      ['sun', 'moon', { amor: .4, convivencia: .3 }],
      ['mars', 'mars', { trabajo: .3, pasion: .2 }]
    ];
    // Del puntaje al porcentaje: media y dispersión de cada área en 4000 parejas al azar, nacidas entre 1940 y 2005.
    this._areaScale = {
      amor: [1.43, 1.15], pasion: [1.87, 1.07], amistad: [1.57, 0.99], comunicacion: [0.43, 1.08],
      trabajo: [0.75, 0.98], convivencia: [0.35, 1.09], compromiso: [0.77, 0.91], crecimiento: [2.65, 1.06]
    };

    this._bondOrder = ['pareja', 'amistad', 'trabajo', 'familia', 'transformacion', 'crecimiento'];
    this._bonds = {
      pareja: {
        label: 'Pareja', phrase: 'de pareja',
        about: 'Romance, deseo y ganas de compartir la vida: Venus, Marte y la Luna de la compuesta, y sus casas 5, 7 y 8.',
        high: 'La compuesta tiene el sello de una pareja: hay romance, deseo y ganas de compartir la vida.',
        mid: 'Hay ingredientes de pareja mezclados con otros: el romance aparece y conviene alimentarlo.',
        low: 'Lo romántico no es lo central de esta compuesta: el vínculo se expresa más por otros caminos.'
      },
      amistad: {
        label: 'Amistad', phrase: 'de amistad',
        about: 'Complicidad, libertad e ideas compartidas: el aire, Urano, Júpiter y las casas 3 y 11.',
        high: 'Es un vínculo de amigos: hay complicidad, risa, libertad y ganas de compartir ideas y planes.',
        mid: 'Hay una base de amistad que acompaña lo demás.',
        low: 'La amistad no es el centro: el vínculo se apoya más en otras cosas.'
      },
      trabajo: {
        label: 'Trabajo', phrase: 'de trabajo',
        about: 'Proyectos, metas y estructura: la tierra, Saturno, Marte y las casas 2, 6 y 10.',
        high: 'Esta compuesta construye: es un vínculo de socios, con metas, método y resultados.',
        mid: 'Pueden construir cosas juntos si se ponen metas claras.',
        low: 'Los proyectos y lo práctico no son lo que más define a esta relación.'
      },
      familia: {
        label: 'Familia', phrase: 'de familia',
        about: 'Cuidado, hogar y raíces: el agua, la Luna, Ceres y la casa 4.',
        high: 'Es un vínculo de hogar: hay cuidado mutuo, protección y sensación de familia.',
        mid: 'Hay cuidado y cercanía: el vínculo puede volverse un refugio.',
        low: 'El hogar y la familia no son el eje de esta compuesta.'
      },
      transformacion: {
        label: 'Transformación', phrase: 'de transformación',
        about: 'Intensidad, crisis y destino: Plutón, los nodos, Quirón y las casas 8 y 12.',
        high: 'Es un vínculo intenso, de los que cambian la vida: remueve, sana y transforma a los dos.',
        mid: 'Hay momentos de intensidad que los transforman.',
        low: 'Es un vínculo más liviano que intenso: no está hecho de grandes crisis.'
      },
      crecimiento: {
        label: 'Crecimiento', phrase: 'de crecimiento',
        about: 'Aprendizaje, viajes y sentido: Júpiter, Neptuno, el fuego y la casa 9.',
        high: 'Es un vínculo que expande: aprenden, viajan, también con la cabeza, y buscan sentido juntos.',
        mid: 'Les hace bien aprender y descubrir cosas juntos.',
        low: 'La aventura y la búsqueda de sentido no son lo central de esta relación.'
      }
    };
    const bondRules = [
      [['sun'], ['moon'], { pareja: [.8, .9, .2], familia: [.8, .9, -.2] }],
      [['venus'], ['mars'], { pareja: [1, 1.1, .8] }],
      [['sun', 'moon'], ['venus'], { pareja: [.7, .8, .1], familia: [.3, .3, 0] }],
      [['venus'], ['jupiter'], { pareja: [.5, .5, .1], amistad: [.6, .6, .2], crecimiento: [.3, .3, .1] }],
      [['sun', 'moon'], ['jupiter'], { amistad: [.6, .6, .2], crecimiento: [.6, .6, .3] }],
      [['mercury'], ['jupiter'], { amistad: [.4, .4, .1], crecimiento: [.5, .5, .2] }],
      [['uranus'], ['sun', 'mercury', 'venus'], { amistad: [.6, .6, .3], pareja: [0, 0, -.2] }],
      [['uranus'], ['moon'], { amistad: [.5, .5, .2], familia: [0, -.2, -.4] }],
      [['saturn'], ['sun', 'mercury', 'mars'], { trabajo: [.8, .8, .4] }],
      [['saturn'], ['moon'], { trabajo: [.5, .5, .3], familia: [.4, .3, -.2] }],
      [['saturn'], ['venus'], { trabajo: [.5, .5, .3], pareja: [.1, 0, -.3] }],
      [['mars'], ['jupiter'], { trabajo: [.6, .6, .2], amistad: [.3, .3, .1], crecimiento: [.3, .3, .2] }],
      [['sun', 'mercury'], ['mars'], { trabajo: [.5, .5, .1], amistad: [.2, .2, 0] }],
      [['pluto'], ['sun', 'moon', 'venus', 'mars'], { transformacion: [.8, 1, .9], pareja: [.1, .2, .1] }],
      [['neptune'], ['sun', 'moon', 'venus'], { crecimiento: [.6, .6, .3], pareja: [.4, .4, 0] }],
      [['node', 'southnode'], ['sun', 'moon', 'venus', 'mars', 'saturn'], { transformacion: [0, .6, 0], crecimiento: [0, .5, 0] }],
      [['chiron'], ['sun', 'moon', 'venus', 'mars'], { transformacion: [.3, .5, .4], crecimiento: [.2, .3, .2] }],
      [['juno'], ['sun', 'moon', 'venus', 'mars'], { pareja: [.2, .6, 0] }],
      [['ceres'], ['sun', 'moon', 'venus'], { familia: [.2, .7, 0] }],
      [['pallas'], ['sun', 'mercury', 'saturn'], { trabajo: [.2, .6, 0] }],
      [['vesta'], ['sun', 'moon', 'mars', 'saturn'], { trabajo: [.2, .4, 0], familia: [.1, .3, 0] }],
      [['eros'], ['venus', 'mars'], { pareja: [.2, .6, .2] }],
      [['psyche'], ['sun', 'moon', 'venus'], { pareja: [.2, .4, 0], crecimiento: [.1, .3, 0] }],
      [['lilith'], ['venus', 'mars'], { pareja: [0, .4, 0], transformacion: [0, .3, 0] }]
    ];
    this._bondRules = new Map();
    for (const [left, right, weights] of bondRules) {
      for (const x of left) for (const y of right) {
        this._bondRules.set(x + '|' + y, weights);
        this._bondRules.set(y + '|' + x, weights);
      }
    }
    this._bondWeights = { sun: 1.2, moon: 1.1, venus: 1, mars: .9, mercury: .8, jupiter: .8, saturn: .8, uranus: .5, neptune: .5, pluto: .6, node: .5 };
    this._bondHouses = this.centered([
      { amistad: .2, pareja: .2 }, { trabajo: .4, familia: .3 }, { amistad: .5, crecimiento: .2 }, { familia: .9 },
      { pareja: .8, amistad: .3 }, { trabajo: .8 }, { pareja: .7, trabajo: .3 }, { transformacion: .8, pareja: .4 },
      { crecimiento: .9 }, { trabajo: .9 }, { amistad: .9 }, { transformacion: .5, crecimiento: .5 }
    ], this._bondOrder);
    // Cuánto mueve cada elemento: por cada planeta de más (o de menos) respecto de lo esperable.
    this._bondElements = {
      fuego: { amistad: .25, crecimiento: .3, pareja: .15 },
      tierra: { trabajo: .4, familia: .2 },
      aire: { amistad: .4, crecimiento: .2 },
      agua: { familia: .35, pareja: .25, transformacion: .2 }
    };
    this._bondSigns = this.centered([
      { pareja: .2, amistad: .3 }, { pareja: .4, familia: .3, trabajo: .2 }, { amistad: .5, crecimiento: .2 },
      { familia: .6 }, { pareja: .4, amistad: .2 }, { trabajo: .5 }, { pareja: .5, amistad: .2 },
      { transformacion: .6, pareja: .2 }, { crecimiento: .6, amistad: .2 }, { trabajo: .6 }, { amistad: .6 },
      { crecimiento: .4, pareja: .2, transformacion: .2 }
    ], this._bondOrder);
    // Igual que en la sinastría: media y dispersión de cada tipo en muchas parejas al azar.
    this._bondScale = {
      pareja: [0.9, 1.04], amistad: [0.79, 1.14], trabajo: [0.84, 1.23],
      familia: [0.22, 0.98], transformacion: [0.86, 1], crecimiento: [0.81, 1]
    };
  }

  art(t) { return /^(Sol|Nodo|Vértex)\b/.test(t) ? 'el ' + t : /^(Luna|Parte)\b/.test(t) ? 'la ' + t : t; }
  Art(t) { const s = this.art(t); return s.charAt(0).toUpperCase() + s.slice(1); }
  capitalize(text) { return text ? text[0].toUpperCase() + text.slice(1) : ''; }

  astro() {
    if (!this._astro) this._astro = Component.makeAstroEngine();
    return this._astro;
  }

  person(slot) {
    const store = typeof window !== 'undefined' && window.AstroStore;
    const defaults = this._defaultPeople[slot];
    const person = this.state[slot] ||
      (store && (store.get('vinculos.' + slot) || (slot === 'a' && store.get('carta')))) || defaults;
    const cityId = String(person.cityId ?? '');
    return {
      name: String(person.name ?? ''), dateStr: String(person.dateStr ?? ''), timeStr: String(person.timeStr ?? ''),
      cityId: this._cities.has(cityId) ? cityId : defaults.cityId, noTime: Boolean(person.noTime)
    };
  }

  editPerson(slot, field, value) {
    const person = this.person(slot);
    const next = { ...person, [field]: field === 'noTime' ? !person.noTime : value };
    this.setState({ [slot]: next, focus: null, open: null });
    const store = typeof window !== 'undefined' && window.AstroStore;
    if (store) store.set('vinculos.' + slot, next);
  }

  // Los puntos elegidos se comparten con Carta (se guardan en «puntos»): lo que cambias aquí se ve allá.
  pointPrefs() {
    const astro = this.astro();
    const store = typeof window !== 'undefined' && window.AstroStore;
    const saved = (store && store.get('puntos')) || this.state.puntos;
    // Por defecto, los diez planetas y el nodo norte, como antes de poder elegir.
    const prefs = { points: astro.BODIES.map(body => body.id), nodeType: 'mean', lilithType: 'mean', partsMode: 'same' };
    if (!saved || typeof saved !== 'object') return prefs;
    if (Array.isArray(saved.points)) {
      const wanted = new Set(saved.points);
      prefs.points = astro.POINTS.filter(point => wanted.has(point.id)).map(point => point.id);
    }
    if (saved.node === 'mean' || saved.node === 'true') prefs.nodeType = saved.node;
    if (saved.lilith === 'mean' || saved.lilith === 'true') prefs.lilithType = saved.lilith;
    if (saved.parts === 'same' || saved.parts === 'reverse') prefs.partsMode = saved.parts;
    return prefs;
  }

  setPoints(patch) {
    const next = { ...this.pointPrefs(), ...patch };
    const saved = { points: next.points, node: next.nodeType, lilith: next.lilithType, parts: next.partsMode };
    const store = typeof window !== 'undefined' && window.AstroStore;
    if (store) store.set('puntos', saved);
    this.setState({ puntos: saved });
  }

  // Lo que el motor necesita para calcular los puntos elegidos. Sin hora no hay partes ni Vértex.
  // Los puntos de apoyo de los porcentajes (Juno, Ceres…) se calculan siempre, aunque no se vean.
  chartOptions(prefs, noTime) {
    const wanted = new Set(prefs.points.concat(this._areaExtras, ['vertex']));
    const points = this._order.filter(id => wanted.has(id) && !this._classic.has(id) && !(noTime && this._timeBound.has(id)));
    return { points, node: prefs.nodeType, lilith: prefs.lilithType, parts: prefs.partsMode };
  }

  dateParts(value) {
    const match = /^(\d{4,6})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return null;
    const [, y, m, d] = match.map(Number);
    const probe = new Date(0);
    probe.setUTCFullYear(y, m - 1, d);
    return y > 0 && probe.getUTCFullYear() === y && probe.getUTCMonth() + 1 === m && probe.getUTCDate() === d
      ? { y, m, d }
      : null;
  }

  timeParts(value) {
    const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
    return match ? { hh: Number(match[1]), mi: Number(match[2]) } : null;
  }

  chartKey(date, time, city, noTime) {
    return [date.y, date.m, date.d, time.hh, time.mi, city.id, noTime].join('/');
  }

  calculateChart(date, time, city, opts) {
    const { tz, lat, lon } = city;
    return this.astro().chart({ ...date, ...time, tz, lat, lon, system: 'placidus' }, opts);
  }

  // Guarda la última carta válida de cada persona: mientras el dato está a medio escribir, la rueda no se vacía.
  localChart(slot, date, time, city, noTime, opts) {
    const saved = this._localCharts[slot];
    const tail = '#' + JSON.stringify(opts);
    const input = date && time ? this.chartKey(date, time, city, noTime) : '';
    if (saved.key === input + tail) return saved.result;

    let error = '';
    if (input) {
      try {
        saved.valid = { key: input + tail, input, source: { date, time, city }, chart: this.calculateChart(date, time, city, opts) };
      } catch {
        error = 'Elige una fecha que se pueda calcular.';
      }
    }
    // Sin un dato válido queda la última carta buena (o la de ejemplo), recalculada si cambiaron los puntos.
    if (!saved.valid || saved.valid.key !== saved.valid.input + tail) {
      let last = saved.valid;
      if (!last) {
        const defaults = this._defaultPeople[slot];
        const source = { date: this.dateParts(defaults.dateStr), time: this.timeParts(defaults.timeStr), city: this._cities.get(defaults.cityId) };
        last = { input: this.chartKey(source.date, source.time, source.city, defaults.noTime), source };
      }
      const { source } = last;
      saved.valid = { key: last.input + tail, input: last.input, source, chart: this.calculateChart(source.date, source.time, source.city, opts) };
    }
    saved.key = input + tail;
    saved.result = { ...saved.valid, error };
    return saved.result;
  }

  birth(slot, prefs = this.pointPrefs()) {
    const input = this.person(slot);
    const { dateStr, timeStr, cityId, noTime } = input;
    const date = this.dateParts(dateStr);
    const time = noTime ? { hh: 12, mi: 0 } : this.timeParts(timeStr);
    const result = this.localChart(slot, date, time, this._cities.get(cityId), noTime, this.chartOptions(prefs, noTime));
    const person = {
      name: input.name.trim() || (slot === 'a' ? 'Persona 1' : 'Persona 2'),
      color: this._colors[slot], noTime
    };
    return {
      input, person, date, result,
      dateError: date ? result.error : 'Escribe una fecha completa',
      timeError: time ? '' : 'Escribe una hora completa'
    };
  }

  personFields(slot, { input, person, date, dateError, timeError }) {
    const { dateStr, noTime } = input;
    const notice = text => ({ text, display: text ? 'block' : 'none' });
    return {
      ...input, key: slot, color: person.color, heading: 'Datos de ' + person.name,
      summary: date ? dateStr.split('-').reverse().join('/') + (noTime ? ' · sin hora' : '') : '',
      dateInvalid: String(Boolean(dateError)), timeInvalid: String(Boolean(timeError)),
      dateNotice: notice(dateError), timeNotice: notice(timeError),
      dateNoticeId: 'vin-' + slot + '-fecha-aviso', timeNoticeId: 'vin-' + slot + '-hora-aviso',
      timeNoteId: 'vin-' + slot + '-sin-hora', timePressed: String(noTime),
      timeMark: noTime ? '#2A1520' : 'transparent', timeCheck: noTime ? '1' : '0',
      timeNoteDisplay: noTime ? 'block' : 'none',
      setName: event => this.editPerson(slot, 'name', event.target.value),
      setDate: event => this.editPerson(slot, 'dateStr', event.target.value),
      setTime: event => this.editPerson(slot, 'timeStr', event.target.value),
      city: this.cityField(slot, this._cities.get(input.cityId), cityId => this.editPerson(slot, 'cityId', cityId),
        this.props && this.props.layout === 'desktop' ? 8 : 6),
      toggleTime: () => this.editPerson(slot, 'noTime')
    };
  }

  // ---------- Buscador de ciudades ----------
  // Escribes y aparecen las ciudades que coinciden, de todos los países y sin importar tildes ni mayúsculas.
  fold(text) {
    return String(text).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  cleanQuery(text) {
    return this.fold(text).replace(/[^a-z0-9]+/g, ' ').trim();
  }

  // Cada ciudad se prepara una vez: su nombre sin tildes ni signos y, para resaltar lo que coincide,
  // en qué letra del nombre de verdad empieza cada letra de ese nombre limpio.
  cityIndex() {
    if (!this._cityIndex) {
      this._collator = new Intl.Collator('es', { sensitivity: 'base' });
      this._cityIndex = this.astro().cities.map(city => {
        const folded = this.fold(city.name);
        let plain = '';
        const at = [];
        for (let i = 0; i < folded.length; i += 1) {
          const letter = /[a-z0-9]/.test(folded[i]);
          if (!letter && (!plain || plain.endsWith(' '))) continue;
          plain += letter ? folded[i] : ' ';
          at.push(i);
        }
        return { city, plain: plain.trimEnd(), at, aligned: folded.length === city.name.length, country: this.cleanQuery(city.country) };
      });
    }
    return this._cityIndex;
  }

  // Primero la que se llama exactamente así, después las que empiezan así, las que tienen una palabra que empieza así
  // y al final las que lo contienen; en cada grupo, capitales y ciudades grandes antes que los pueblos, y por orden
  // alfabético. «Mérida, ven» busca Mérida solo en los países que empiezan por «ven».
  findCities(text, limit) {
    const [namePart, ...rest] = String(text).split(',');
    const query = this.cleanQuery(namePart);
    const countryQuery = this.cleanQuery(rest.join(' '));
    if (!query) return { list: [], total: 0, query };
    const found = [];
    for (const entry of this.cityIndex()) {
      if (countryQuery && !entry.country.startsWith(countryQuery)) continue;
      let tier;
      let pos;
      if (entry.plain.startsWith(query)) { pos = 0; tier = entry.plain === query ? 0 : 1; }
      else if ((pos = (' ' + entry.plain).indexOf(' ' + query)) >= 0) tier = 2;
      else if ((pos = entry.plain.indexOf(query)) >= 0) tier = 3;
      else continue;
      found.push({ entry, pos, rank: tier * 2 + (entry.city.minor ? 1 : 0) });
    }
    const collator = this._collator;
    found.sort((a, b) => a.rank - b.rank || collator.compare(a.entry.city.name, b.entry.city.name)
      || collator.compare(a.entry.city.country, b.entry.city.country));
    return { list: found.slice(0, limit), total: found.length, query };
  }

  // El nombre partido en tres para poner en negrita lo que coincide con lo escrito.
  cityParts({ entry, pos }, length) {
    const name = entry.city.name;
    if (!entry.aligned || !length) return { before: name, match: '', after: '' };
    const start = entry.at[pos];
    const end = entry.at[pos + length - 1] + 1;
    return { before: name.slice(0, start), match: name.slice(start, end), after: name.slice(end) };
  }

  // En el móvil, con el teclado abierto, el campo suele quedar abajo: si debajo no caben las sugerencias, salen encima.
  cityGoesUp(input) {
    if (typeof window === 'undefined' || !input || typeof input.getBoundingClientRect !== 'function') return false;
    const box = input.getBoundingClientRect();
    const view = window.visualViewport;
    const top = view ? view.offsetTop : 0;
    const below = top + (view ? view.height : window.innerHeight) - box.bottom;
    return below < 280 && box.top - top > below;
  }

  // Lo que la plantilla necesita para un campo de ciudad. Mientras buscas, el campo muestra lo que escribes y la
  // ciudad elegida queda de pista; al salir del campo sin elegir, vuelve la ciudad de antes.
  cityField(field, city, choose, limit) {
    const search = this.state.citySearch;
    const searching = Boolean(search && search.field === field);
    const label = city.name + ', ' + city.country;
    const { list, total, query } = searching ? this.findCities(search.text, limit) : { list: [], total: 0, query: '' };
    const active = list.length ? Math.min(search.active, list.length - 1) : -1;
    const id = 'ciudad-' + field;
    const current = () => {
      const now = this.state.citySearch;
      return now && now.field === field ? now : null;
    };
    const pick = (cityId, event) => {
      choose(cityId);
      this.setState({ citySearch: null });
      // Con el dedo o el ratón, elegir cierra el teclado del móvil; con Intro, el foco se queda en el campo.
      const root = event.type === 'click' && event.target && event.target.getRootNode ? event.target.getRootNode() : null;
      const input = root && root.activeElement;
      if (input && input.blur) input.blur();
    };
    return {
      id, listId: id + '-lista', value: searching ? search.text : label, placeholder: label,
      open: Boolean(query), hasOptions: list.length > 0, expanded: String(list.length > 0),
      activeId: active >= 0 ? id + '-' + active : '',
      popClass: searching && search.up ? 'city-pop up' : 'city-pop',
      options: list.map((item, index) => ({
        id: id + '-' + index, selected: String(index === active), ...this.cityParts(item, query.length),
        country: ', ' + item.entry.city.country,
        pick: event => pick(item.entry.city.id, event)
      })),
      more: total > list.length ? 'Y ' + (total - list.length) + ' más. Sigue escribiendo para afinar.' : '',
      empty: Boolean(query) && !total,
      // Pulsar dentro de la lista no saca el foco del campo (si no, la lista se cerraría antes del clic).
      hold: event => event.preventDefault(),
      focus: () => { if (!current()) this.setState({ citySearch: { field, text: '', active: 0, up: false } }); },
      blur: () => { if (current()) this.setState({ citySearch: null }); },
      type: event => {
        const now = current();
        let text = String(event.target.value ?? '');
        const native = event.nativeEvent;
        if (!now && native && native.inputType) {
          // El campo mostraba la ciudad elegida (por ejemplo, después de elegir con Intro): lo escrito la reemplaza.
          text = typeof native.data === 'string' && /^insert/.test(native.inputType) ? native.data
            : text.includes(label) ? text.replace(label, '') : '';
        }
        const up = now && now.text.trim() ? now.up : this.cityGoesUp(event.target);
        this.setState({ citySearch: { field, text, active: 0, up } });
      },
      keys: event => {
        const now = current();
        if (!now) return;
        if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && list.length) {
          event.preventDefault();
          const step = event.key === 'ArrowDown' ? 1 : list.length - 1;
          this.setState({ citySearch: { ...now, active: (active + step) % list.length } });
        } else if (event.key === 'Enter' && list.length) {
          event.preventDefault();
          pick(list[active].entry.city.id, event);
        } else if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          this.setState({ citySearch: null });
        }
      }
    };
  }

  compositeHouses(chartA, chartB, angles) {
    const astro = this.astro();
    const date = astro.fromJD((chartA.jd + chartB.jd) / 2);
    const day = astro.jd(date);
    const radians = Math.PI / 180;
    const obliquity = astro.obliquity(day) * radians;
    const asc = angles.asc * radians;
    const mc = angles.mc * radians;
    // Solve for the latitude and sidereal time that yield the composite axes.
    const ramc = Math.atan2(Math.sin(mc) * Math.cos(obliquity), Math.cos(mc));
    const horizon = Math.cos(ramc) / Math.tan(asc);
    const latitude = Math.atan(-(horizon + Math.sin(ramc) * Math.cos(obliquity)) / Math.sin(obliquity));
    const longitude = astro.delta(ramc / radians, astro.gmst(day));
    return astro.houses(date, latitude / radians, longitude, 'placidus');
  }

  data(birthA, birthB, prefs) {
    const { person: personA, result: a } = birthA;
    const { person: personB, result: b } = birthB;
    const key = [a.key, b.key, personA.noTime, personB.noTime, prefs.points.join()].join('|');
    if (this._dataKey !== key) {
      this._data = this.chartData(a.chart, b.chart, personA.noTime, personB.noTime, prefs.points);
      this._dataKey = key;
      this._fans = null;
    }
    this._data.personA = personA;
    this._data.personB = personB;
    return this._data;
  }

  chartData(chartA, chartB, noTimeA, noTimeB, shown) {
    const astro = this.astro();
    const byId = this._points;
    // Los puntos elegidos que tiene cada carta: sin hora no hay partes ni Vértex, y fuera de 1900–2099, ni asteroides.
    const pick = positions => shown.filter(id => positions[id]).map(id => positions[id]);
    const listA = pick(chartA.positions);
    const listB = pick(chartB.positions);
    // Los cuerpos lentos entre sí (Urano, Neptuno, Plutón, Quirón, los centauros y Eris) son aspectos de generación:
    // los comparte casi toda la gente de esos años.
    const slow = new Set(['uranus', 'neptune', 'pluto', 'chiron', 'pholus', 'nessus', 'chariklo', 'eris']);
    const personal = new Set(['sun', 'moon', 'mercury', 'venus', 'mars']);
    const sparks = new Set(['venus', 'mars']);
    const sparkPartners = new Set(['sun', 'moon', 'venus', 'mars']);
    const family = type => type === 'conjunction' ? 'conjuncion' : type === 'trine' || type === 'sextile' ? 'armonia' : 'tension';
    const keep = aspect => aspect.type !== 'quincunx' && !(slow.has(aspect.a) && slow.has(aspect.b));
    const importance = aspect => Number(personal.has(aspect.a)) + Number(personal.has(aspect.b));
    const synastry = astro.aspects(listA, listB, { orbScale: .8 })
      .filter(keep)
      .sort((x, y) => importance(y) - importance(x) || x.orb - y.orb)
      .map(aspect => ({
        ...aspect, key: 's-' + aspect.a + '-' + aspect.b, family: family(aspect.type),
        spark: (sparks.has(aspect.a) && sparkPartners.has(aspect.b)) || (sparks.has(aspect.b) && sparkPartners.has(aspect.a))
      }));

    const composite = astro.composite(chartA.positions, chartB.positions);
    const compositeList = pick(composite);
    const compositeAspects = astro.aspects(compositeList).filter(keep).map(aspect => ({ ...aspect, family: family(aspect.type) }));
    const compositeAngles = !noTimeA && !noTimeB ? astro.compositeAngles(chartA.angles, chartB.angles) : null;
    const houses = compositeAngles ? this.compositeHouses(chartA, chartB, compositeAngles) : null;
    const areas = this.synastryAreas(chartA, chartB, noTimeA, noTimeB);
    const bonds = this.compositeBonds(composite, compositeAngles, houses);
    return {
      byId, chartA, chartB, listA, listB, synastry, composite, compositeList, compositeAspects, compositeAngles, houses, areas, bonds,
      cuspsA: noTimeA ? null : chartA.houses.cusps, cuspsB: noTimeB ? null : chartB.houses.cusps
    };
  }

  formatOrb(orb) {
    const minutes = Math.round(orb * 60);
    return Math.floor(minutes / 60) + '°' + String(minutes % 60).padStart(2, '0') + '′';
  }

  orbNote(orb) {
    if (orb < 1) return 'Con menos de un grado de orbe, es de los contactos que más se sienten.';
    if (orb < 3) return 'El orbe es cerrado: se nota con claridad.';
    return 'El orbe es amplio: se nota, pero con menos fuerza.';
  }

  /* ---------- Textos largos (js/data-vinculos.js) ---------- */
  texts() { return (typeof window !== 'undefined' && window.VINCULOS) || null; }
  names(text, map) { return text.replace(/\{(\w)\}/g, (m, k) => (k in map ? map[k] : m)); }
  owned(id, name, data) { return data.byId[id].name + ' de ' + name; }
  compositeName(id, data) { return data.byId[id].name + (this._feminine.has(id) ? ' compuesta' : ' compuesto'); }
  // Con artículo: «el Mercurio compuesto», «la Venus compuesta».
  compositeArt(id, data) { return (this._feminine.has(id) ? 'la ' : 'el ') + this.compositeName(id, data); }
  // «de» + un tema: «del deseo», «de la libertad».
  of(text) { return /^el /.test(text) ? 'del ' + text.slice(3) : 'de ' + text; }
  kicker(id) { return id === 'eris' ? 'Planeta enano' : this._kickers[this._points[id].group]; }

  signText(id, sign) {
    const V = this.texts();
    const signs = this.astro().SIGNS;
    const text = V && V.signos[id] && V.signos[id][signs[sign].id];
    if (text) return text;
    // Los puntos: de qué hablan y cómo se expresan en el signo, como en Carta.
    if (this._functions[id][2]) {
      return this.Art(this._points[id].name) + ' habla ' + this.of(this._functions[id][2]) + '. En ' + signs[sign].name + ' se expresa ' + this._signStyles[sign] + '.';
    }
    return this.capitalize(this._functions[id][1]) + ' se expresa ' + this._signStyles[sign] + '.';
  }

  // En la compuesta el signo habla de la relación, no de una persona.
  compositeSignText(id, sign) {
    const V = this.texts();
    const text = V && V.compsignos && V.compsignos[id] && V.compsignos[id][this.astro().SIGNS[sign].id];
    return text || this.capitalize(this._functions[id][1]) + (this._singular.has(id) ? ' se expresa ' : ' se expresan ') + this._signStyles[sign] + '.';
  }

  overlayText(id, house, owner, houseOwner) {
    const V = this.texts();
    const text = V && V.casas[id] && V.casas[id][house - 1];
    return text ? this.names(text, { p: owner, c: houseOwner })
      : this.capitalize(this._functions[id][0].replace('%s', owner)) + ' se nota sobre todo en ' + this._houseAreas[house - 1] + ' de ' + houseOwner + '.';
  }

  compositeText(id, house) {
    const V = this.texts();
    const text = V && V.compuesta[id] && V.compuesta[id][house - 1];
    return text || 'Este tema de la relación se vive sobre todo en ' + this._houseAreas[house - 1] + '.';
  }

  // El texto del par de planetas: {1} es la dueña del primer planeta en el orden Sol, Luna, Mercurio…
  pairReading(aspect, data) {
    const V = this.texts();
    const flip = this._order.indexOf(aspect.a) > this._order.indexOf(aspect.b);
    const key = flip ? aspect.b + '-' + aspect.a : aspect.a + '-' + aspect.b;
    const entry = V && V.pares[key] && V.pares[key][aspect.family];
    if (!entry) return null;
    const map = flip ? { 1: data.personB.name, 2: data.personA.name } : { 1: data.personA.name, 2: data.personB.name };
    return { paras: entry.texto.map(text => this.names(text, map)), ask: this.names(entry.pregunta, map) };
  }

  planetBlock(id, pos, owner, other, cusps, data, color) {
    const astro = this.astro();
    const f = astro.fmt(pos.lon);
    const house = cusps ? astro.houseOf(pos.lon, cusps) : 0;
    const retro = pos.retro ? (this._feminine.has(id) ? ', retrógrada' : ', retrógrado') : '';
    const point = data.byId[id];
    return {
      key: owner + '-' + id, glyph: point.glyph || point.short, markClass: point.glyph ? 'glyph' : 'abbr', color,
      title: this.owned(id, owner, data) + ' en ' + f.signName + ', ' + f.deg + '°' + retro,
      text: this.signText(id, pos.sign),
      houseTitle: house ? 'En la casa ' + house + ' de ' + other + ', ' + this._houseAreas[house - 1] + '.'
        : 'Sin la hora de nacimiento de ' + other + ' no se sabe en qué casa cae.',
      houseText: house ? this.overlayText(id, house, owner, other) : ''
    };
  }

  aspectReading(aspect, data) {
    const { personA, personB } = data;
    const pair = this.pairReading(aspect, data);
    const fallback = this.capitalize(this._functions[aspect.a][0].replace('%s', personA.name)) + ' y ' +
      this._functions[aspect.b][0].replace('%s', personB.name) + ' ' + this._verbs[aspect.family][0] + '.';
    return {
      paras: pair ? pair.paras : [fallback],
      note: this._typeNotes[aspect.type] + ' ' + this.orbNote(aspect.orb),
      blocks: [
        this.planetBlock(aspect.a, data.chartA.positions[aspect.a], personA.name, personB.name, data.cuspsB, data, this._colors.a),
        this.planetBlock(aspect.b, data.chartB.positions[aspect.b], personB.name, personA.name, data.cuspsA, data, this._colors.b)
      ],
      hasAspects: false, aspects: [], aspectsTitle: '',
      ask: pair ? pair.ask : ''
    };
  }

  // Una frase para el aspecto entre dos planetas de la compuesta, con el verbo en el número del tema leído.
  compositeLink(id, other, family) {
    const plural = !this._singular.has(id);
    const verbs = {
      conjuncion: [plural ? 'se mezclan con ' : 'se mezcla con ', ': los dos temas se alimentan y se vuelven centrales en el vínculo.'],
      armonia: [plural ? 'encuentran apoyo en ' : 'encuentra apoyo en ', ', y eso vuelve más fácil sostener lo que construyen.'],
      tension: [plural ? 'chocan con ' : 'choca con ', ': es un punto que pide ajustes y conversaciones a tiempo.']
    }[family];
    return this.capitalize(this._functions[id][1]) + ' ' + verbs[0] + this._functions[other][1] + verbs[1];
  }

  compositeReading(body, data) {
    const astro = this.astro();
    const house = data.houses ? astro.houseOf(body.lon, data.houses.cusps) : 0;
    const aspects = data.compositeAspects.filter(a => a.a === body.id || a.b === body.id).map(a => {
      const other = a.a === body.id ? a.b : a.a;
      const typeName = astro.ASPECTS.find(t => t.id === a.type).name;
      return {
        key: other, icon: this._aspectIcons[a.type],
        title: typeName + ' con ' + this.compositeArt(other, data),
        text: this.compositeLink(body.id, other, a.family),
        orb: this.formatOrb(a.orb)
      };
    });
    return {
      paras: [this.capitalize(this.compositeArt(body.id, data)) + ' habla ' + this.of(this._functions[body.id][1]) + '.', this.compositeSignText(body.id, body.sign)],
      note: '',
      blocks: [house ? {
        key: 'casa', glyph: '', markClass: '', color: '', title: 'En la casa ' + house + ', ' + this._houseAreas[house - 1] + '.',
        text: this.compositeText(body.id, house), houseTitle: '', houseText: ''
      } : {
        key: 'casa', glyph: '', markClass: '', color: '', title: 'Sin casas',
        text: 'Para saber en qué casa de la compuesta cae cada planeta hacen falta las horas de nacimiento de las dos personas.',
        houseTitle: '', houseText: ''
      }],
      hasAspects: aspects.length > 0, aspects, aspectsTitle: this._planetIds.has(body.id) ? 'Con los demás planetas de la compuesta' : 'Con los planetas de la compuesta',
      ask: ''
    };
  }

  /* ---------- Tarjeta de lo elegido: un cuadro, un elemento o un planeta ---------- */
  countLabel(n, one, many) { return n === 1 ? 'Un ' + one : n + ' ' + many; }

  categoryCard(id, counts) {
    const c = this._categories[id];
    const n = counts[id];
    let level;
    if (id === 'armonia' || id === 'tension') {
      const a = counts.armonia, t = counts.tension, diff = a - t;
      const many = (k, rest) => (k === 1 ? 'Es uno' : 'Son ' + k) + ' frente a ' + rest;
      if (id === 'armonia') {
        level = !a ? 'No hay aspectos de armonía entre sus planetas: el vínculo se sostiene más por la intensidad que por la comodidad, y la calma se construye con acuerdos.'
          : diff > 2 ? many(a, t + ' de tensión') + ': la base del vínculo es amable y fácil de sostener. Conviene usar esa facilidad para hablar también de lo difícil.'
          : diff < -2 ? many(a, t + ' de tensión') + ': menos, y por eso valiosos. Son los lugares a los que volver cuando el vínculo se pone intenso.'
          : many(a, t + ' de tensión') + ', una mezcla pareja: el vínculo tiene lugares cómodos y también desafíos, algo que suele dar relaciones con vida.';
      } else {
        level = !t ? 'No hay aspectos de tensión entre sus planetas: la relación fluye con facilidad, aunque sin roces también cuesta que algo empuje a cambiar.'
          : diff < -2 ? many(t, a + ' de armonía') + ': es un vínculo intenso, con roces que obligan a crecer. Nombrar las diferencias a tiempo evita que se acumulen.'
          : diff > 2 ? many(t, a + ' de armonía') + ': los roces existen, pero tienen una base amable donde apoyarse. Por eso mismo conviene no esquivarlos.'
          : many(t, a + ' de armonía') + ', una mezcla pareja: los roces conviven con lugares cómodos donde descansar de ellos.';
      }
    } else if (id === 'fusion') {
      level = !n ? 'No hay conjunciones entre sus cartas: cada quien conserva su terreno, y el encuentro se da por afinidad o por contraste.'
        : n < 3 ? 'Esas conjunciones marcan temas centrales del vínculo: allí lo de cada quien se mezcla y se potencia.'
        : 'Hay muchas conjunciones: la relación se siente intensa y muy personal, con zonas donde cuesta distinguir qué es de cada quien.';
    } else {
      level = !n ? 'No hay contactos de chispa entre sus planetas personales: la atracción, si existe, nace de otros lugares, como la complicidad o la admiración.'
        : n < 3 ? 'Hay algo de chispa: suficiente para que la atracción se note sin dominar la relación.'
        : 'Hay mucha chispa: la atracción y el deseo ocupan un lugar central, algo que da vida y que también puede encender discusiones.';
    }
    return {
      kicker: c.label, bg: c.bg, ink: c.ink, title: this.countLabel(n, 'aspecto de ' + c.label.toLowerCase(), 'aspectos de ' + c.label.toLowerCase()),
      paras: [c.text, level], houseTitle: '', houseText: '',
      foot: n ? (n === 1 ? 'Lo tienes abajo.' : 'Los tienes abajo, del más fuerte al más suave.') : ''
    };
  }

  planetCard(focus, data) {
    const astro = this.astro();
    const isA = focus.side === 'a';
    const owner = isA ? data.personA.name : data.personB.name;
    const other = isA ? data.personB.name : data.personA.name;
    const pos = (isA ? data.chartA : data.chartB).positions[focus.id];
    const block = this.planetBlock(focus.id, pos, owner, other, isA ? data.cuspsB : data.cuspsA, data, this._colors[focus.side]);
    const n = data.synastry.filter(a => (isA ? a.a : a.b) === focus.id).length;
    return {
      kicker: this.kicker(focus.id), bg: this._colors[focus.side], ink: '#2A1520', title: block.title, paras: [block.text], houseTitle: block.houseTitle, houseText: block.houseText,
      foot: n ? this.countLabel(n, 'aspecto', 'aspectos') + ' con los planetas de ' + other + (n === 1 ? ': lo tienes abajo.' : ': los tienes abajo.')
        : 'No forma aspectos con los planetas de ' + other + ' dentro del orbe.'
    };
  }

  elementCard(id, data) {
    const e = this._elements[id];
    const signs = this.astro().SIGNS;
    const inside = data.compositeList.filter(body => this._planetIds.has(body.id) && signs[body.sign].element === id);
    const n = inside.length;
    const names = inside.map(body => data.byId[body.id].name);
    const list = names.length > 1 ? names.slice(0, -1).join(', ') + ' y ' + names[names.length - 1] : names[0];
    return {
      kicker: 'Elemento', bg: e.bg, ink: '#2A1520', title: e.label + ': ' + (n === 1 ? 'un planeta' : n + ' planetas'),
      paras: [e.text, n >= 4 ? e.many : n >= 2 ? e.some : e.none], houseTitle: '', houseText: '',
      foot: n ? (n === 1 ? list + ' está' : list + ' están') + ' en signos de ' + e.label.toLowerCase() + '.' : 'Ningún planeta de la compuesta está en signos de ' + e.label.toLowerCase() + '.'
    };
  }

  /* ---------- Afinidad por área (sinastría) y tipo de vínculo (compuesta) ---------- */
  // Resta a cada fila de una tabla (casas, signos) lo que daría una fila cualquiera: así una carta con hora
  // no sale más alta que una sin hora, ni un signo suma por el solo hecho de existir.
  centered(table, order) {
    const mean = Object.fromEntries(order.map(id => [id, table.reduce((sum, row) => sum + (row[id] || 0), 0) / table.length]));
    return table.map(row => Object.fromEntries(order.map(id => [id, (row[id] || 0) - mean[id]]).filter(([, value]) => Math.abs(value) > 1e-9)));
  }

  // Los cuerpos con que se calculan los porcentajes (los de siempre y los puntos de apoyo), estén o no a la vista.
  scoreBodies(positions) {
    return this._order.filter(id => (this._classic.has(id) || this._areaExtras.includes(id) || id === 'vertex') && positions[id])
      .map(id => positions[id]);
  }

  // Cuánto pesa un aspecto: 1 si es exacto, menos cuanto más abierto (nunca menos de 0,3).
  aspectStrength(aspect, scale) {
    const type = this.astro().ASPECTS.find(t => t.id === aspect.type);
    const extra = !this._classic.has(aspect.a) || !this._classic.has(aspect.b);
    const sensitive = this._sensitive.has(aspect.a) || this._sensitive.has(aspect.b);
    const luminary = ['sun', 'moon'].includes(aspect.a) || ['sun', 'moon'].includes(aspect.b);
    const allowed = (sensitive ? 3 : extra ? Math.min(type.orb, 3) : type.orb + (luminary ? 1 : 0)) * scale;
    return .3 + .7 * Math.max(0, 1 - aspect.orb / allowed);
  }

  familyValue(values, type) {
    if (type === 'trine') return values[0];
    if (type === 'sextile') return values[0] * .85;
    if (type === 'conjunction') return values[1];
    return type === 'opposition' && values[2] < 0 ? values[2] * .85 : values[2];
  }

  // Del puntaje al porcentaje: la pareja típica queda cerca del 55 % y casi ninguna baja del 10 % ni pasa del 95 %.
  percent(raw, [mean, spread]) {
    return Math.max(3, Math.min(98, Math.round(55 + 40 * Math.tanh((raw - mean) / (1.3 * spread)))));
  }

  elementRelation(a, b) {
    if (a === b) return 'same';
    const pair = [a, b].sort().join('-');
    return pair === 'aire-fuego' || pair === 'agua-tierra' ? 'kin' : 'clash';
  }

  // Sinastría: aspectos entre los dos, planetas sobre los ángulos y en las casas del otro, y elementos de los signos.
  synastryAreas(chartA, chartB, noTimeA, noTimeB) {
    const astro = this.astro();
    const scores = Object.fromEntries(this._areaOrder.map(id => [id, { raw: 0, parts: [] }]));
    const add = (area, value, part) => {
      if (!value) return;
      scores[area].raw += value;
      scores[area].parts.push({ ...part, value });
    };
    const bodiesA = this.scoreBodies(chartA.positions);
    const bodiesB = this.scoreBodies(chartB.positions);
    astro.aspects(bodiesA, bodiesB, { orbScale: .8 })
      .filter(aspect => aspect.type !== 'quincunx' && !(this._slow.has(aspect.a) && this._slow.has(aspect.b)))
      .forEach(aspect => {
        const rule = this._areaRules.get(aspect.a + '|' + aspect.b);
        if (!rule) return;
        const strength = this.aspectStrength(aspect, .8);
        const part = { kind: 'aspect', a: aspect.a, b: aspect.b, type: aspect.type, key: 's-' + aspect.a + '-' + aspect.b };
        for (const area in rule) add(area, strength * this.familyValue(rule[area], aspect.type), part);
      });
    const sides = [
      { bodies: bodiesA, owner: 'a', host: 'b', chart: chartB, noTime: noTimeB },
      { bodies: bodiesB, owner: 'b', host: 'a', chart: chartA, noTime: noTimeA }
    ];
    for (const { bodies, owner, host, chart, noTime } of sides) {
      if (noTime) continue;
      for (const body of bodies) {
        // Sobre un ángulo de la otra persona, hasta 4°.
        for (const angle in this._angleRules) {
          const rule = this._angleRules[angle][body.id];
          if (!rule) continue;
          const orb = Math.abs(astro.delta(body.lon, chart.angles[angle]));
          if (orb > 4) continue;
          const part = { kind: 'angle', id: body.id, owner, host, angle };
          for (const area in rule) add(area, (.3 + .7 * (1 - orb / 4)) * rule[area], part);
        }
        // En una casa de la otra persona.
        const weight = this._visitors[body.id];
        if (!weight) continue;
        const house = astro.houseOf(body.lon, chart.houses.cusps);
        const rule = this._houseRules[house - 1];
        const part = { kind: 'house', id: body.id, owner, host, house };
        for (const area in rule) add(area, weight * rule[area], part);
      }
    }
    const signs = astro.SIGNS;
    const elementOf = (chart, id) => chart.positions[id] && signs[chart.positions[id].sign].element;
    const relationValue = { same: .8, kin: .4, clash: -.6 };
    for (const [x, y, weights] of this._signRules) {
      for (const [idA, idB] of x === y ? [[x, y]] : [[x, y], [y, x]]) {
        const elementA = elementOf(chartA, idA);
        const elementB = elementOf(chartB, idB);
        if (!elementA || !elementB) continue;
        const relation = this.elementRelation(elementA, elementB);
        const part = { kind: 'sign', a: idA, b: idB, relation, elementA, elementB };
        for (const area in weights) add(area, weights[area] * relationValue[relation], part);
      }
    }
    return this._areaOrder.map(id => ({ id, raw: scores[id].raw, pct: this.percent(scores[id].raw, this._areaScale[id]), parts: scores[id].parts }));
  }

  // Compuesta: aspectos entre sus planetas, sus casas (con las dos horas), sus elementos y algunos signos clave.
  compositeBonds(composite, angles, houses) {
    const astro = this.astro();
    const scores = Object.fromEntries(this._bondOrder.map(id => [id, { raw: 0, parts: [] }]));
    const add = (type, value, part) => {
      if (!value) return;
      scores[type].raw += value;
      scores[type].parts.push({ ...part, value });
    };
    const bodies = this.scoreBodies(composite);
    astro.aspects(bodies)
      .filter(aspect => aspect.type !== 'quincunx' && !(this._slow.has(aspect.a) && this._slow.has(aspect.b)))
      .forEach(aspect => {
        const rule = this._bondRules.get(aspect.a + '|' + aspect.b);
        if (!rule) return;
        const strength = this.aspectStrength(aspect, 1);
        const part = { kind: 'aspect', a: aspect.a, b: aspect.b, type: aspect.type };
        for (const type in rule) add(type, strength * this.familyValue(rule[type], aspect.type), part);
      });
    if (houses) {
      for (const body of bodies) {
        const weight = this._bondWeights[body.id];
        if (!weight) continue;
        const house = astro.houseOf(body.lon, houses.cusps);
        const rule = this._bondHouses[house - 1];
        for (const type in rule) add(type, weight * rule[type], { kind: 'house', id: body.id, house });
      }
    }
    const signs = astro.SIGNS;
    const planets = bodies.filter(body => this._planetIds.has(body.id));
    for (const element in this._bondElements) {
      const inside = planets.filter(body => signs[body.sign].element === element);
      const extra = inside.length - planets.length / 4;
      const rule = this._bondElements[element];
      const part = { kind: 'element', element, count: inside.length, ids: inside.map(body => body.id) };
      for (const type in rule) add(type, extra * rule[type], part);
    }
    const keys = [['sun', 1], ['moon', .8], ['venus', .6]].filter(([id]) => composite[id]).map(([id, weight]) => [id, composite[id].lon, weight]);
    if (angles) keys.push(['asc', angles.asc, .8]);
    for (const [id, lon, weight] of keys) {
      const sign = Math.floor(astro.norm(lon) / 30);
      const rule = this._bondSigns[sign];
      for (const type in rule) add(type, weight * rule[type], { kind: 'sign', id, sign });
    }
    return this._bondOrder.map(id => ({ id, raw: scores[id].raw, pct: this.percent(scores[id].raw, this._bondScale[id]), parts: scores[id].parts }));
  }

  /* ---------- Lectura de un área o de un tipo de vínculo ---------- */
  // Una línea para cada cosa que suma o resta.
  partLabel(part, data, composite) {
    const astro = this.astro();
    const names = { a: data.personA.name, b: data.personB.name };
    const elements = { fuego: 'fuego', tierra: 'tierra', aire: 'aire', agua: 'agua' };
    if (composite) {
      const name = id => id === 'asc' ? 'el Ascendente compuesto' : this.compositeArt(id, data);
      if (part.kind === 'aspect') return this.capitalize(name(part.a)) + this.joinAspect(part.type, name(part.b));
      if (part.kind === 'house') return this.capitalize(name(part.id)) + ' en la casa ' + part.house + ', ' + this._houseAreas[part.house - 1];
      if (part.kind === 'sign') return this.capitalize(name(part.id)) + ' en ' + astro.SIGNS[part.sign].name;
      if (!part.count) return 'Ningún planeta de la compuesta en signos de ' + elements[part.element];
      const feminine = part.element === 'tierra' || part.element === 'agua';
      const amount = part.count > 2.5 ? (feminine ? 'Mucha ' : 'Mucho ') : (feminine ? 'Poca ' : 'Poco ');
      return amount + elements[part.element] + ' en la compuesta (' + (part.count === 1 ? 'un planeta' : part.count + ' planetas') + ')';
    }
    const own = (id, side) => (this._angleNames[id] ? 'el ' + this._angleNames[id] : this.art(data.byId[id].name)) + ' de ' + names[side];
    if (part.kind === 'aspect') return this.capitalize(own(part.a, 'a')) + this.joinAspect(part.type, own(part.b, 'b'));
    if (part.kind === 'angle') return this.capitalize(own(part.id, part.owner)) + ' sobre ' + own(part.angle, part.host);
    if (part.kind === 'house') return this.capitalize(own(part.id, part.owner)) + ' en la casa ' + part.house + ' de ' + names[part.host];
    const where = part.relation === 'same' ? 'en signos de ' + elements[part.elementA]
      : 'en ' + elements[part.elementA] + ' y ' + elements[part.elementB] + (part.relation === 'kin' ? ', elementos afines' : ', elementos que chocan');
    if (part.a === part.b) {
      const plural = { sun: 'Los Soles', moon: 'Las Lunas', mercury: 'Los Mercurios', venus: 'Las Venus', mars: 'Los Martes' }[part.a];
      return plural + ' de los dos ' + where;
    }
    return this.capitalize(own(part.a, 'a')) + ' y ' + own(part.b, 'b') + ' ' + where;
  }

  joinAspect(type, name) {
    return (' ' + this._aspectPhrases[type] + ' ' + name).replace(/ a el /, ' al ');
  }

  // Lo que más suma y lo que más resta, sin repetir líneas.
  topParts(parts, sign, limit) {
    const seen = new Set();
    // Una casa o un signo nunca restan de verdad: solo suman menos que otros. No van en «lo que resta».
    const neutral = part => part.kind === 'house' || (part.kind === 'sign' && !part.relation);
    return parts.filter(part => sign > 0 ? part.value > .1 : part.value < -.15 && !neutral(part))
      .sort((x, y) => sign > 0 ? y.value - x.value : x.value - y.value)
      .filter(part => {
        const id = JSON.stringify([part.kind, part.a, part.b, part.id, part.owner, part.angle, part.house, part.element, part.sign]);
        if (seen.has(id)) return false;
        seen.add(id);
        return true;
      })
      .slice(0, limit);
  }

  levelOf(pct) {
    return pct >= 70 ? 'high' : pct >= 40 ? 'mid' : 'low';
  }

  affinityReading(item, info, data, composite, count) {
    const label = part => this.partLabel(part, data, composite);
    const plus = this.topParts(item.parts, 1, 3).map((part, i) => ({ key: 'p' + i, text: label(part), icon: 'M7 2.5v9M2.5 7h9' }));
    const minus = this.topParts(item.parts, -1, 2).map((part, i) => ({ key: 'm' + i, text: label(part), icon: 'M2.5 7h9' }));
    let foot = '';
    if (count) {
      foot = composite
        ? (count === 1 ? 'El planeta que más lo marca está abajo.' : 'Abajo tienes los ' + count + ' planetas que más lo marcan.')
        : (count === 1 ? 'El aspecto que cuenta para ' + info.phrase + ' está abajo.' : 'Abajo tienes los ' + count + ' aspectos que cuentan para ' + info.phrase + '.');
    }
    return {
      about: info.about,
      text: info[this.levelOf(item.pct)],
      plus, showPlus: plus.length > 0, plusTitle: composite ? 'Lo que lo marca' : 'Lo que más suma',
      minus, showMinus: minus.length > 0, minusTitle: composite ? 'Lo que lo frena' : 'Lo que resta',
      ask: info.ask || '',
      foot
    };
  }

  // Los aspectos a la vista que cuentan para un área, del que más pesa al que menos.
  areaAspects(area, data) {
    const weight = new Map();
    area.parts.forEach(part => { if (part.key) weight.set(part.key, (weight.get(part.key) || 0) + Math.abs(part.value)); });
    return data.synastry.filter(aspect => weight.has(aspect.key)).sort((x, y) => weight.get(y.key) - weight.get(x.key));
  }

  // Los planetas a la vista que más marcan un tipo de vínculo, y los aspectos entre ellos que suman.
  bondBodies(bond, data) {
    const weight = new Map();
    const pairs = new Set();
    const bump = (id, value) => weight.set(id, (weight.get(id) || 0) + value);
    bond.parts.filter(part => part.value > 0).forEach(part => {
      if (part.kind === 'aspect') { bump(part.a, part.value); bump(part.b, part.value); pairs.add(part.a + '|' + part.b); pairs.add(part.b + '|' + part.a); }
      else if (part.kind === 'element') part.ids.forEach(id => bump(id, part.value / Math.max(1, part.ids.length)));
      else if (part.id !== 'asc') bump(part.id, part.value);
    });
    const bodies = data.compositeList.filter(body => weight.has(body.id)).sort((x, y) => weight.get(y.id) - weight.get(x.id));
    return { bodies, pairs };
  }

  // El bloque de porcentajes: las áreas en la sinastría, los tipos de vínculo en la compuesta.
  affinity(synastry, data, filter, counts) {
    const composite = !synastry;
    const list = composite ? data.bonds : data.areas;
    const infos = composite ? this._bonds : this._areas;
    const prefix = composite ? 'tipo-' : 'area-';
    const ranked = list.slice().sort((x, y) => y.pct - x.pct);
    const [first, second] = ranked;
    const lead = composite
      ? 'Sobre todo, un vínculo ' + infos[first.id].phrase + (second.pct >= first.pct - 10 ? ', con mucho ' + infos[second.id].phrase + '.' : '.')
      : 'Se encuentran sobre todo en ' + infos[first.id].phrase + ' y ' + infos[second.id].phrase + '.';
    const rows = list.map(item => {
      const info = infos[item.id];
      const key = prefix + item.id;
      const isOpen = filter === key;
      return {
        key, isOpen, expanded: String(isOpen), regionId: 'vin-' + key,
        label: info.label, pctText: item.pct + ' %', width: item.pct + '%',
        aria: info.label + ': ' + item.pct + ' por ciento' + (isOpen ? '. Toca para cerrar' : '. Toca para ver de dónde sale'),
        bg: isOpen ? '#2A1520' : 'transparent', ink: isOpen ? '#F3C4B4' : '#2A1520',
        reading: isOpen ? this.affinityReading(item, info, data, composite, counts) : null,
        toggle: () => this.setState(s => ({ filter: s.filter === key ? null : key, focus: null, open: null, more: false }))
      };
    });
    return {
      title: composite ? 'Tipo de vínculo' : 'Afinidad por área',
      lead, rows,
      note: composite
        ? 'Una guía para conversar, no un veredicto: sale de los aspectos, los elementos y los signos de la compuesta, y de sus casas si están las dos horas.'
        : 'Una guía para conversar, no un veredicto: sale de los aspectos entre sus cartas, de sus elementos y, con hora de nacimiento, de los ángulos y las casas.'
    };
  }

  /* ---------- Más del vínculo: dobles, casas, elementos, lenguajes del amor y tabla ---------- */
  extras(data) {
    const astro = this.astro();
    const names = { a: data.personA.name, b: data.personB.name };
    const label = id => this._points[id].name;
    const typeNames = { conjunction: 'conjunción', sextile: 'sextil', square: 'cuadratura', trine: 'trígono', opposition: 'oposición' };
    const symbols = { conjunction: '☌', sextile: '⚹', square: '□', trine: '△', opposition: '☍' };
    const byKey = new Map(data.synastry.map(aspect => [aspect.key, aspect]));
    const own = (id, side) => this.art(label(id)) + ' de ' + names[side];
    const phrase = aspect => own(aspect.a, 'a') + this.joinAspect(aspect.type, own(aspect.b, 'b'));
    const openAspect = key => () => this.setState({ mode: 'sin', filter: null, focus: null, open: key, more: true });

    // Contactos dobles: el mismo par de planetas se toca en las dos direcciones.
    const doubles = [];
    const seen = new Set();
    for (const aspect of data.synastry) {
      if (aspect.a === aspect.b) continue;
      const back = byKey.get('s-' + aspect.b + '-' + aspect.a);
      const pair = [aspect.a, aspect.b].sort().join('|');
      if (!back || seen.has(pair)) continue;
      seen.add(pair);
      doubles.push({
        key: 'd-' + pair, title: label(aspect.a) + ' y ' + label(aspect.b),
        text: this.capitalize(phrase(aspect)) + ', y ' + phrase(back) + '.',
        open: openAspect(aspect.key)
      });
    }

    // Los planetas de cada quien en las casas del otro.
    const overlay = (guest, host, cusps, list) => {
      const title = 'Planetas de ' + names[guest] + ' en las casas de ' + names[host];
      if (!cusps) return { key: guest, title, rows: [], hasRows: false, note: 'Falta la hora de nacimiento de ' + names[host] + ': sin ella no hay casas.' };
      const houses = new Map();
      list.filter(body => this._planetIds.has(body.id) || body.id === 'node').forEach(body => {
        const house = astro.houseOf(body.lon, cusps);
        houses.set(house, (houses.get(house) || []).concat(label(body.id)));
      });
      const rows = [...houses.keys()].sort((x, y) => x - y).map(house => ({
        key: guest + house, house: 'Casa ' + house, area: this._houseAreas[house - 1], names: houses.get(house).join(', ')
      }));
      return { key: guest, title, rows, hasRows: rows.length > 0, note: '' };
    };
    const overlays = [overlay('b', 'a', data.cuspsA, data.listB), overlay('a', 'b', data.cuspsB, data.listA)];

    // Elementos de cada quien, con los diez planetas.
    const elementIds = ['fuego', 'tierra', 'aire', 'agua'];
    const count = chart => {
      const counts = { fuego: 0, tierra: 0, aire: 0, agua: 0 };
      for (const id of this._planetIds) if (chart.positions[id]) counts[astro.SIGNS[chart.positions[id].sign].element]++;
      return counts;
    };
    const countA = count(data.chartA);
    const countB = count(data.chartB);
    const dots = n => '●'.repeat(n) || '–';
    const elementRows = elementIds.map(id => ({
      key: id, label: this._elements[id].label, a: dots(countA[id]), b: dots(countB[id]),
      aria: this._elements[id].label + ': ' + names.a + ' ' + countA[id] + ', ' + names.b + ' ' + countB[id]
    }));
    const top = counts => elementIds.reduce((best, id) => counts[id] > counts[best] ? id : best, 'fuego');
    const lower = id => this._elements[id].label.toLowerCase();
    const topA = top(countA), topB = top(countB);
    const lacks = {
      fuego: 'el entusiasmo y la iniciativa piden más impulso', tierra: 'lo práctico y lo concreto piden más atención',
      aire: 'hablar las cosas y tomar distancia les cuesta más', agua: 'lo emocional pide más cuidado'
    };
    let elementText = topA === topB
      ? 'Los dos ponen sobre todo ' + lower(topA) + ': se entienden en eso, aunque también pueden reforzar lo mismo.'
      : names.a + ' pone sobre todo ' + lower(topA) + ' y ' + names.b + ', ' + lower(topB) + ': cada quien aporta lo que al otro le falta.';
    const missing = elementIds.filter(id => countA[id] + countB[id] <= 1);
    if (missing.length) elementText += ' Entre los dos casi no hay ' + missing.map(lower).join(' ni ') + ': ' + missing.map(id => lacks[id]).join('; ') + '.';

    // Lenguajes del amor: Venus dice cómo quiere cada quien; Marte, qué le enciende.
    const venusWays = {
      fuego: 'quiere con entusiasmo: le llegan los planes, la admiración y que le celebren',
      tierra: 'quiere con hechos: el cuidado práctico, el tiempo compartido y el contacto físico',
      aire: 'quiere con palabras: la conversación, el humor y sentirse escuchado',
      agua: 'quiere con el corazón: la ternura, la intimidad y sentir que le comprenden'
    };
    const marsWays = {
      fuego: 'va de frente; le enciende la iniciativa, el reto y la espontaneidad',
      tierra: 'va con calma y constancia; le enciende la sensualidad y la seguridad',
      aire: 'seduce con ideas; le enciende el ingenio, el juego y la libertad',
      agua: 'se acerca por intuición; le enciende la intimidad emocional y la complicidad'
    };
    const love = [['a', data.chartA], ['b', data.chartB]].map(([side, chart]) => {
      const venus = astro.SIGNS[chart.positions.venus.sign];
      const mars = astro.SIGNS[chart.positions.mars.sign];
      return {
        key: side, name: names[side],
        venus: 'Con Venus en ' + venus.name + ', ' + venusWays[venus.element] + '.',
        mars: 'Con Marte en ' + mars.name + ', ' + marsWays[mars.element] + '.'
      };
    });

    // Tabla de aspectos: los planetas de A en filas y los de B en columnas.
    const ids = [...this._planetIds].filter(id => data.listA.some(b => b.id === id) && data.listB.some(b => b.id === id));
    const glyph = id => this._points[id].glyph || this._points[id].short;
    const families = { conjuncion: '#F2DC8F', armonia: '#C2D1A9', tension: '#E5937F' };
    const header = [{ key: 'h-0', text: '', aria: '' }].concat(ids.map(id => ({ key: 'h-' + id, text: glyph(id), aria: label(id) + ' de ' + names.b })));
    const grid = ids.map(rowId => ({
      key: 'r-' + rowId, head: glyph(rowId), headAria: label(rowId) + ' de ' + names.a,
      cells: ids.map(colId => {
        const aspect = byKey.get('s-' + rowId + '-' + colId);
        return aspect
          ? { key: colId, has: true, none: false, text: symbols[aspect.type] + '︎', bg: families[aspect.family], open: openAspect(aspect.key),
              aria: this.capitalize(phrase(aspect)) + '. Toca para leerlo' }
          : { key: colId, has: false, none: true, text: '', bg: 'transparent', open: null, aria: '' };
      })
    }));

    return {
      doubles, hasDoubles: doubles.length > 0, noDoubles: doubles.length === 0, doublesCount: String(doubles.length),
      overlays, elementRows, elementText, nameA: names.a, nameB: names.b, love,
      header, grid, gridColumns: 'repeat(' + (ids.length + 1) + ',minmax(0,1fr))', hasGrid: ids.length > 0
    };
  }

  /* ---------- Más de la compuesta: lo que está activo este mes y la carta Davison ---------- */
  compositeExtras(data) {
    const astro = this.astro();
    const label = id => this._points[id].name;
    const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    const monthsLong = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const symbols = { conjunction: '☌', sextile: '⚹', square: '□', trine: '△', opposition: '☍' };
    const family = type => type === 'conjunction' ? 'conjuncion' : type === 'trine' || type === 'sextile' ? 'armonia' : 'tension';

    // Tránsitos de los próximos 30 días sobre los planetas de la compuesta.
    const themes = {
      sun: 'atención y energía', mercury: 'conversaciones y decisiones', venus: 'cariño, placer y reconciliación',
      mars: 'impulso, deseo y roces', jupiter: 'crecimiento y oportunidades', saturn: 'compromiso, pruebas y estructura',
      uranus: 'cambios y sorpresas', neptune: 'sueños, inspiración o confusión', pluto: 'transformación profunda'
    };
    const movers = Object.keys(themes);
    const slow = new Set(['jupiter', 'saturn', 'uranus', 'neptune', 'pluto']);
    const targets = [...this._planetIds].filter(id => data.composite[id]);
    const types = astro.ASPECTS.filter(type => type.id !== 'quincunx');
    const today = this.props.now ? new Date(this.props.now) : new Date();
    const start = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), 12);
    const best = new Map();
    for (let day = 0; day <= 30; day++) {
      const date = new Date(start + day * 86400000);
      const sky = astro.positions(date, { ids: movers });
      for (const mover of movers) {
        if (!sky[mover]) continue;
        for (const target of targets) {
          const separation = Math.abs(astro.delta(sky[mover].lon, data.composite[target].lon));
          for (const type of types) {
            const orb = Math.abs(separation - type.angle);
            const key = mover + '|' + target + '|' + type.id;
            const seen = best.get(key);
            if (!seen || orb < seen.orb) best.set(key, { mover, target, type: type.id, orb, date, day });
          }
        }
      }
    }
    const verbs = {
      armonia: (theme, area) => 'trae ' + theme + ' a ' + area + ', con facilidad.',
      tension: (theme, area) => 'pone a prueba ' + area + ': ' + theme + '.',
      conjuncion: (theme, area) => 'enciende ' + area + ': ' + theme + '.'
    };
    const transits = [...best.values()]
      .filter(t => t.orb <= (slow.has(t.mover) ? 1.5 : 1) && !(t.mover === 'sun' && t.type !== 'conjunction' && t.type !== 'opposition'))
      .sort((x, y) => x.day - y.day || x.orb - y.orb)
      .slice(0, 12)
      .map(t => {
        const fam = family(t.type);
        const ongoing = slow.has(t.mover) && (t.day === 0 || t.day === 30);
        return {
          key: t.mover + t.target + t.type,
          when: ongoing ? 'todo el mes' : t.date.getUTCDate() + ' ' + months[t.date.getUTCMonth()],
          title: label(t.mover) + ' ' + symbols[t.type] + '︎ ' + this.compositeArt(t.target, data).replace(/^(el|la) /, ''),
          text: (this.Art(label(t.mover)) + ' ' + verbs[fam](themes[t.mover], this._functions[t.target][1])).replace(/ a el /g, ' al '),
          bg: { conjuncion: '#F2DC8F', armonia: '#C2D1A9', tension: '#E5937F' }[fam]
        };
      });

    // Carta Davison: el momento y el lugar a mitad de camino entre los dos nacimientos.
    const cityA = this._cities.get(this.person('a').cityId);
    const cityB = this._cities.get(this.person('b').cityId);
    const bothTimes = !data.personA.noTime && !data.personB.noTime;
    let davison = null;
    if (cityA && cityB) {
      const date = astro.fromJD((data.chartA.jd + data.chartB.jd) / 2);
      const lat = (cityA.lat + cityB.lat) / 2;
      const lon = astro.norm(cityA.lon + astro.delta(cityB.lon, cityA.lon) / 2 + 180) - 180;
      const chart = astro.chartAt(date, lat, lon, 'placidus', {});
      const signOf = lon => astro.SIGNS[Math.floor(astro.norm(lon) / 30)];
      const ids = [...this._planetIds].filter(id => chart.positions[id]);
      const rows = ids.map(id => {
        const f = astro.fmt(chart.positions[id].lon);
        return { key: id, name: label(id), where: f.deg + '° ' + f.signName + (bothTimes ? ', casa ' + astro.houseOf(chart.positions[id].lon, chart.houses.cusps) : '') };
      });
      const sun = astro.SIGNS[chart.positions.sun.sign];
      const moon = astro.SIGNS[chart.positions.moon.sign];
      const paras = [
        'Sol en ' + sun.name + ': la relación se expresa ' + this._signStyles[sun.i] + '.',
        'Luna en ' + moon.name + ': por dentro, el vínculo se vive ' + this._signStyles[moon.i] + '.'
      ];
      if (bothTimes) {
        const asc = signOf(chart.angles.asc);
        paras.push('Ascendente en ' + asc.name + ': hacia afuera, los demás los ven ' + this._signStyles[asc.i] + '.');
      }
      const ns = lat >= 0 ? 'N' : 'S';
      const ew = lon >= 0 ? 'E' : 'O';
      davison = {
        moment: date.getUTCDate() + ' de ' + monthsLong[date.getUTCMonth()] + ' de ' + date.getUTCFullYear()
          + (bothTimes ? ', ' + String(date.getUTCHours()).padStart(2, '0') + ':' + String(date.getUTCMinutes()).padStart(2, '0') + ' UTC' : '')
          + ', en ' + Math.abs(lat).toFixed(1) + '° ' + ns + ' y ' + Math.abs(lon).toFixed(1) + '° ' + ew,
        paras: paras.map((text, i) => ({ key: 'p' + i, text })),
        rows,
        note: bothTimes ? '' : 'Sin las dos horas de nacimiento no hay Ascendente ni casas, y la Luna puede cambiar de signo.'
      };
    }
    return {
      transits, hasTransits: transits.length > 0, noTransits: transits.length === 0, transitCount: String(transits.length),
      davison, hasDavison: Boolean(davison)
    };
  }

  cachedCompositeExtras(data) {
    const key = this._dataKey + '|' + new Date().toISOString().slice(0, 10) + '|' + this.person('a').cityId + '|' + this.person('b').cityId;
    if (this._compExtrasKey !== key) {
      this._compExtras = this.compositeExtras(data);
      this._compExtrasKey = key;
    }
    return this._compExtras;
  }

  /* ---------- Tus personas y tus notas (se guardan solo en este navegador) ---------- */
  store() {
    return typeof window !== 'undefined' && window.AstroStore ? window.AstroStore : null;
  }

  savedPeople() {
    const store = this.store();
    const list = (store && store.get('vinculos.personas')) || this.state.personas || [];
    return Array.isArray(list) ? list.filter(p => p && typeof p.name === 'string' && typeof p.dateStr === 'string') : [];
  }

  writePeople(list) {
    const store = this.store();
    if (store) store.set('vinculos.personas', list);
    this.setState({ personas: list });
  }

  personId(person) {
    return (person.name.trim().toLowerCase() || 'sin-nombre') + '|' + person.dateStr;
  }

  savePerson(slot) {
    const person = this.person(slot);
    const entry = { id: this.personId(person), name: person.name.trim() || (slot === 'a' ? 'Persona 1' : 'Persona 2'), dateStr: person.dateStr, timeStr: person.timeStr, cityId: person.cityId, noTime: person.noTime };
    const list = this.savedPeople().filter(p => p.id !== entry.id);
    this.writePeople([entry].concat(list).slice(0, 40));
  }

  removePerson(id) {
    this.writePeople(this.savedPeople().filter(p => p.id !== id));
  }

  loadPerson(id, slot) {
    const saved = this.savedPeople().find(p => p.id === id);
    if (!saved) return;
    const next = { name: saved.name, dateStr: saved.dateStr, timeStr: saved.timeStr, cityId: saved.cityId, noTime: Boolean(saved.noTime) };
    const store = this.store();
    if (store) store.set('vinculos.' + slot, next);
    this.setState({ [slot]: next, focus: null, open: null, filter: null, more: false });
  }

  // Afinidad de la persona 1 con cada persona guardada, en el área elegida.
  comparison(data, prefs, areaId) {
    const self = this.personId(this.person('a'));
    const key = [this._dataKey, areaId, JSON.stringify(this.savedPeople())].join('#');
    if (this._comparisonKey === key) return this._comparison;
    const rows = [];
    for (const saved of this.savedPeople()) {
      if (saved.id === self) continue;
      const date = this.dateParts(saved.dateStr);
      const time = saved.noTime ? { hh: 12, mi: 0 } : this.timeParts(saved.timeStr);
      const city = this._cities.get(saved.cityId);
      if (!date || !time || !city) continue;
      let chart;
      try { chart = this.calculateChart(date, time, city, this.chartOptions({ ...prefs, points: [] }, saved.noTime)); } catch { continue; }
      const areas = this.synastryAreas(data.chartA, chart, data.personA.noTime, saved.noTime);
      const area = areas.find(item => item.id === areaId);
      const top = areas.slice().sort((x, y) => y.pct - x.pct)[0];
      rows.push({ id: saved.id, name: saved.name, pct: area.pct, top: this._areas[top.id].label });
    }
    rows.sort((x, y) => y.pct - x.pct);
    this._comparison = rows;
    this._comparisonKey = key;
    return rows;
  }

  pairNoteKey() {
    return [this.personId(this.person('a')), this.personId(this.person('b'))].sort().join('&');
  }

  notes() {
    const store = this.store();
    const all = (store && store.get('vinculos.notas')) || this.state.notas || {};
    return all && typeof all === 'object' ? all : {};
  }

  writeNote(text) {
    const all = { ...this.notes() };
    const key = this.pairNoteKey();
    if (text.trim()) all[key] = text.slice(0, 4000); else delete all[key];
    const store = this.store();
    if (store) store.set('vinculos.notas', all);
    this.setState({ notas: all });
  }

  peopleBlock(data, prefs) {
    const names = { a: data.personA.name, b: data.personB.name };
    const saved = this.savedPeople();
    const ids = { a: this.personId(this.person('a')), b: this.personId(this.person('b')) };
    const savedIds = new Set(saved.map(p => p.id));
    const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    const shortDate = value => { const d = this.dateParts(value); return d ? d.d + ' ' + months[d.m - 1] + ' ' + d.y : value; };
    const saveButtons = ['a', 'b'].map(slot => ({
      key: slot, label: savedIds.has(ids[slot]) ? names[slot] + ' ya está en tu lista' : 'Guardar a ' + names[slot],
      pressed: String(savedIds.has(ids[slot])), save: () => this.savePerson(slot)
    }));
    const people = saved.map(p => ({
      key: p.id, name: p.name, date: shortDate(p.dateStr) + (p.noTime ? ', sin hora' : ''),
      current: p.id === ids.a || p.id === ids.b, other: p.id !== ids.a,
      withLabel: 'Ver con ' + names.a, withAria: 'Ver la sinastría de ' + names.a + ' con ' + p.name,
      load: () => this.loadPerson(p.id, 'b'), asFirst: () => this.loadPerson(p.id, 'a'),
      firstAria: 'Poner a ' + p.name + ' como primera persona',
      remove: () => this.removePerson(p.id), removeAria: 'Quitar a ' + p.name + ' de tus personas'
    }));
    const areaId = this._areas[this.state.compareArea] ? this.state.compareArea : 'amor';
    const ranked = this.comparison(data, prefs, areaId).map(row => ({
      key: row.id, name: row.name, pctText: row.pct + ' %', width: row.pct + '%', top: 'Lo más alto: ' + row.top.toLowerCase(),
      load: () => this.loadPerson(row.id, 'b'), aria: 'Ver la sinastría de ' + names.a + ' con ' + row.name + ', ' + row.pct + ' por ciento'
    }));
    const areaChips = this._areaOrder.map(id => ({
      key: id, label: this._areas[id].label, pressed: String(id === areaId),
      bg: id === areaId ? '#2A1520' : 'transparent', ink: id === areaId ? '#F3C4B4' : '#2A1520',
      pick: () => this.setState({ compareArea: id })
    }));
    const note = this.notes()[this.pairNoteKey()] || '';
    return {
      count: String(saved.length), saveButtons, people, hasPeople: people.length > 0, noPeople: people.length === 0,
      ranked, hasRanked: ranked.length > 0, areaChips,
      rankTitle: 'Con quién tiene ' + names.a + ' más ' + this._areas[areaId].label.toLowerCase(),
      note, noteLabel: 'Notas sobre ' + names.a + ' y ' + names.b, hasNote: note ? '1' : '',
      setNote: event => this.writeNote(String(event.target.value ?? '')),
      shareImage: () => { this.shareImage(); }, printReport: () => this.printReport(), shareNote: this.state.shareNote || ''
    };
  }

  /* ---------- Compartir: imagen y PDF ---------- */
  reportData() {
    const prefs = this.pointPrefs();
    const data = this.data(this.birth('a', prefs), this.birth('b', prefs), prefs);
    const names = { a: data.personA.name, b: data.personB.name };
    const rank = list => list.slice().sort((x, y) => y.pct - x.pct);
    const areas = data.areas.map(item => ({ label: this._areas[item.id].label, pct: item.pct, text: this._areas[item.id][this.levelOf(item.pct)] }));
    const bonds = data.bonds.map(item => ({ label: this._bonds[item.id].label, pct: item.pct, text: this._bonds[item.id][this.levelOf(item.pct)] }));
    const [a1, a2] = rank(data.areas);
    const [b1, b2] = rank(data.bonds);
    const typeNames = { conjunction: 'conjunción', sextile: 'sextil', square: 'cuadratura', trine: 'trígono', opposition: 'oposición' };
    const aspects = data.synastry.slice(0, 12).map(a => this.capitalize(this.art(data.byId[a.a].name)) + ' de ' + names.a + this.joinAspect(a.type, this.art(data.byId[a.b].name) + ' de ' + names.b));
    const extras = this.extras(data);
    const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const today = new Date();
    return {
      names, title: names.a + ' y ' + names.b,
      areaLead: 'Se encuentran sobre todo en ' + this._areas[a1.id].phrase + ' y ' + this._areas[a2.id].phrase + '.',
      bondLead: 'Sobre todo, un vínculo ' + this._bonds[b1.id].phrase + (b2.pct >= b1.pct - 10 ? ', con mucho ' + this._bonds[b2.id].phrase : '') + '.',
      areas, bonds, aspects, total: data.synastry.length,
      doubles: extras.doubles.map(d => d.text), elementText: extras.elementText, love: extras.love,
      note: this.notes()[this.pairNoteKey()] || '',
      date: today.getDate() + ' de ' + months[today.getMonth()] + ' de ' + today.getFullYear()
    };
  }

  // PDF e imagen: los arma la página (js/astro-runtime.js, window.AstroShare) con los datos del informe.
  printReport() {
    const share = typeof window !== 'undefined' && window.AstroShare;
    if (share) share.print(this.reportData());
  }

  shareImage() {
    const share = typeof window !== 'undefined' && window.AstroShare;
    if (!share) return;
    share.image(this.reportData()).then(note => { if (note) this.setState({ shareNote: note }); });
  }

  /* ---------- Puntos de la carta ---------- */
  // El mismo panel de Carta: qué puntos se ven y cómo se calculan los nodos, Lilith y las partes.
  pointsPanel(prefs, data) {
    const astro = this.astro();
    const shown = new Set(prefs.points);
    const inOrder = ids => astro.POINTS.filter(point => ids.has(point.id)).map(point => point.id);
    const noTime = data.personA.noTime || data.personB.noTime;
    const groups = astro.POINT_GROUPS.map(group => {
      const members = astro.POINTS.filter(point => point.group === group.id);
      const all = members.every(point => shown.has(point.id));
      return {
        key: group.id,
        name: group.name,
        toggleLabel: all ? 'Ninguno' : 'Todos',
        toggleAria: (all ? 'Quitar todos los de ' : 'Mostrar todos los de ') + group.name.toLowerCase(),
        toggle: () => {
          const next = new Set(shown);
          members.forEach(point => (all ? next.delete(point.id) : next.add(point.id)));
          this.setPoints({ points: inOrder(next) });
        },
        items: members.map(point => {
          const on = shown.has(point.id);
          return {
            key: point.id,
            name: this._shortNames[point.id] || point.name,
            mark: point.glyph || point.short,
            markClass: point.glyph ? 'glyph' : 'abbr',
            markSize: point.glyph ? '13px' : '8px',
            checked: String(on),
            box: on ? '#2A1520' : 'transparent',
            check: on ? '1' : '0',
            dim: on && noTime && this._timeBound.has(point.id) ? '.5' : '1',
            pick: () => {
              const next = new Set(shown);
              if (on) next.delete(point.id);
              else next.add(point.id);
              this.setPoints({ points: inOrder(next) });
            }
          };
        })
      };
    });
    const option = (label, field, choices) => ({
      key: field,
      label,
      choices: choices.map(([value, text], i) => {
        const on = prefs[field] === value;
        return {
          key: value, label: text, pressed: String(on), edge: i ? '0' : '1.5px',
          bg: on ? '#2A1520' : 'transparent', fg: on ? '#F3C4B4' : '#2A1520',
          pick: () => this.setPoints({ [field]: value })
        };
      })
    });
    const minor = new Set(astro.POINTS.filter(point => point.group === 'asteroides' || point.group === 'centauros').map(point => point.id));
    const missing = prefs.points.some(id => minor.has(id) && (!data.chartA.positions[id] || !data.chartB.positions[id]));
    const notes = ['Es la misma selección de Carta.'];
    if (noTime && prefs.points.some(id => this._timeBound.has(id))) {
      notes.push('Las partes y el Vértex necesitan la hora de nacimiento.');
    }
    notes.push(missing
      ? 'Para una de las fechas no hay datos de asteroides ni centauros: se calculan de 1900 a 2099.'
      : 'Asteroides y centauros: datos de la NASA, de 1900 a 2099.');
    return {
      groups,
      options: [
        option('Nodos', 'nodeType', [['mean', 'Medio'], ['true', 'Verdadero']]),
        option('Lilith', 'lilithType', [['mean', 'Media'], ['true', 'Verdadera']]),
        option('Partes', 'partsMode', [['same', 'Día = noche'], ['reverse', 'Día ≠ noche']])
      ],
      count: shown.size + ' de ' + astro.POINTS.length,
      note: notes.join(' ')
    };
  }

  /* ---------- Rueda ---------- */
  continuous(id, angle) {
    const previous = this._rotations.get(id);
    const value = previous === undefined ? angle : previous + this.astro().delta(angle, previous);
    this._rotations.set(id, value);
    return value;
  }

  point(angle, radius) {
    const radians = angle * Math.PI / 180;
    return { x: 165 - radius * Math.cos(radians), y: 165 + radius * Math.sin(radians) };
  }

  xy({ x, y }) {
    return x.toFixed(2) + ' ' + y.toFixed(2);
  }

  placement(label, angle, radius) {
    const point = this.point(angle, radius);
    return { label, x: (point.x / 3.3).toFixed(3), y: (point.y / 3.3).toFixed(3) };
  }

  segment(angleA, radiusA, angleB, radiusB) {
    return 'M' + this.xy(this.point(angleA, radiusA)) + 'L' + this.xy(this.point(angleB, radiusB));
  }

  zodiac() {
    if (this._zodiac) return this._zodiac;
    const signs = this.astro().SIGNS;
    const ring = { fuego: '', tierra: '', aire: '', agua: '' };
    for (const sign of signs) {
      const start = sign.i * 30;
      const end = start + 30;
      ring[sign.element] += 'M' + this.xy(this.point(start, 165)) + 'A165 165 0 0 0 ' +
        this.xy(this.point(end, 165)) + 'L' + this.xy(this.point(end, 147)) +
        'A147 147 0 0 1 ' + this.xy(this.point(start, 147)) + 'Z';
    }
    this._zodiac = {
      ringFuegoD: ring.fuego, ringTierraD: ring.tierra, ringAireD: ring.aire, ringAguaD: ring.agua,
      signs: signs.map(sign => ({ ...this.placement(sign.name, sign.i * 30 + 15, 156), glyph: sign.glyph })),
      ticksD: Array.from({ length: 72 }, (_, i) => this.segment(i * 5, i % 2 === 0 ? 141.5 : 144, i * 5, 147)).join('')
    };
    return this._zodiac;
  }

  // Reparte los discos de una pista para que no se pisen. widthOf da el ancho (en grados) de cada disco:
  // los grupos que chocan se juntan y se abren alrededor de su posición media, así los sueltos no se mueven.
  fan(list, widthOf) {
    if (!list.length) return {};
    const ordered = list.slice().sort((a, b) => a.lon - b.lon);
    let widest = -1;
    let first = 0;
    // El círculo se abre por el hueco más grande, para que un grupo pueda cruzar 0° Aries.
    ordered.forEach((body, i) => {
      const next = ordered[(i + 1) % ordered.length];
      const gap = next.lon - body.lon + (i === ordered.length - 1 ? 360 : 0);
      if (gap > widest) {
        widest = gap;
        first = (i + 1) % ordered.length;
      }
    });
    // Cada grupo deja sus discos lado a lado; offsets son sus lugares alrededor del ángulo medio.
    const makeGroup = (bodies, sum) => {
      const steps = [0];
      for (let i = 1; i < bodies.length; i++) steps.push(steps[i - 1] + (widthOf(bodies[i - 1]) + widthOf(bodies[i])) / 2);
      const middle = steps.reduce((total, step) => total + step, 0) / steps.length;
      const center = sum / bodies.length;
      const offsets = steps.map(step => step - middle);
      return { bodies, sum, offsets, first: center + offsets[0], last: center + offsets[offsets.length - 1] };
    };
    const room = (left, right) => (widthOf(left.bodies[left.bodies.length - 1]) + widthOf(right.bodies[0])) / 2;
    const groups = [];
    for (let offset = 0; offset < ordered.length; offset++) {
      const index = first + offset;
      const body = ordered[index % ordered.length];
      let group = makeGroup([body], body.lon + (index >= ordered.length ? 360 : 0));
      while (groups.length) {
        const left = groups[groups.length - 1];
        if (group.first - left.last >= room(left, group)) break;
        groups.pop();
        group = makeGroup(left.bodies.concat(group.bodies), left.sum + group.sum);
      }
      groups.push(group);
    }
    // Si el último grupo choca con el primero por el otro lado del círculo, también se juntan.
    while (groups.length > 1) {
      const last = groups[groups.length - 1];
      if (groups[0].first + 360 - last.last >= room(last, groups[0])) break;
      groups.pop();
      let merged = makeGroup(last.bodies.concat(groups[0].bodies), last.sum - 360 * last.bodies.length + groups[0].sum);
      while (groups.length > 1 && groups[1].first - merged.last < room(merged, groups[1])) {
        merged = makeGroup(merged.bodies.concat(groups[1].bodies), merged.sum + groups[1].sum);
        groups.splice(1, 1);
      }
      groups[0] = merged;
    }
    const fanned = {};
    for (const group of groups) {
      const center = group.sum / group.bodies.length;
      group.bodies.forEach((body, i) => { fanned[body.id] = center + group.offsets[i]; });
    }
    return fanned;
  }

  // Dibuja la rueda. look: qué planetas y qué aspectos resaltar (lo decide renderVals).
  wheel(synastry, data, look) {
    const astro = this.astro();
    const inner = this.state.swapped ? 'b' : 'a';
    const innerChart = inner === 'a' ? data.chartA : data.chartB;
    const innerPerson = inner === 'a' ? data.personA : data.personB;
    const showHouses = synastry ? !innerPerson.noTime : Boolean(data.houses);
    const angles = synastry ? innerChart.angles : data.compositeAngles;
    const cusps = showHouses ? (synastry ? innerChart.houses.cusps : data.houses.cusps) : [];
    const asc = showHouses ? angles.asc : 0;
    const ringRotation = this.continuous('zodiac', asc);
    const hub = synastry ? 78 : 90;
    const tracks = synastry
      ? [{ side: inner, list: inner === 'a' ? data.listA : data.listB, radius: 102 },
        { side: inner === 'a' ? 'b' : 'a', list: inner === 'a' ? data.listB : data.listA, radius: 128 }]
      : [{ side: 'composite', list: data.compositeList, radius: 120 }];

    const cuspSegments = cusps.map(lon => this.segment(lon - asc, hub, lon - asc, 147));
    const houseNumbers = cusps.map((cusp, i) => {
      const mid = cusp + astro.norm(cusps[(i + 1) % 12] - cusp) / 2;
      return this.placement(String(i + 1), mid - asc, hub + 6.5);
    });
    const axisLabels = showHouses ? [this.placement('AC', 0, hub - 9), this.placement('MC', angles.mc - asc, hub - 9)] : [];

    // Discos chicos, para que casi ninguno tenga que correrse de su grado: los planetas, un poco más grandes
    // que los nodos, Lilith, las partes y los asteroides. Las medidas van en píxeles; la rueda mide 330 unidades.
    const desktop = this.props && this.props.layout === 'desktop';
    const scale = (desktop ? 600 : 354) / 330;
    const sizeOf = body => (this._planetIds.has(body.id) ? (desktop ? 24 : 18) : (desktop ? 18 : 14));
    const reach = body => sizeOf(body) / 2 / scale;
    if (!this._fans) this._fans = {};
    let leadersD = '';
    const dots = { aOn: '', aDim: '', bOn: '', bDim: '' };
    const dotPath = (p, r) => 'M' + (p.x - r).toFixed(2) + ' ' + p.y.toFixed(2) + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0';
    const markers = [];
    for (const track of tracks) {
      const cacheKey = track.side + track.radius;
      if (!this._fans[cacheKey]) {
        this._fans[cacheKey] = this.fan(track.list, body => 2 * Math.asin((reach(body) + 1.5 / scale) / track.radius) * 180 / Math.PI);
      }
      const fanned = this._fans[cacheKey];
      const outer = track.radius > 115;
      for (const body of track.list) {
        const exact = body.lon - asc;
        const shown = fanned[body.id] - asc;
        const spot = this.point(shown, track.radius);
        // La línea fina solo aparece si el disco tuvo que correrse de su grado. La pista de fuera marca además
        // el grado exacto en el borde del zodíaco; las demás, con el punto del centro.
        const moved = Math.abs(astro.delta(fanned[body.id], body.lon)) > .5;
        const edge = reach(body) + .8;
        if (outer && synastry) {
          leadersD += this.segment(exact, 147, exact, 143);
          if (moved) leadersD += this.segment(exact, 143, shown, track.radius + edge);
        } else if (moved) {
          leadersD += this.segment(shown, track.radius - edge, exact, hub);
        }
        const state = look.marker(track.side, body.id);
        const color = this._colors[track.side];
        const owner = track.side === 'a' ? data.personA.name : track.side === 'b' ? data.personB.name : '';
        const f = astro.fmt(body.lon);
        const point = data.byId[body.id];
        const planet = this._planetIds.has(body.id);
        const size = sizeOf(body);
        const hit = size + (desktop ? 6 : 9);
        markers.push({
          key: track.side + '-' + body.id, glyph: point.glyph || point.short, markClass: point.glyph ? 'glyph' : 'abbr',
          size, hit, half: -hit / 2,
          font: point.glyph ? (planet ? (desktop ? 15.5 : 12) : (desktop ? 12 : 10)) : (desktop ? 8.5 : 7.5),
          x: (spot.x / 3.3).toFixed(3), y: (spot.y / 3.3).toFixed(3),
          bg: color, ink: '#2A1520', opacity: state.dim ? '.32' : '1',
          ring: state.on ? '0 0 0 2px #4B2D42,0 0 0 4px ' + color : 'none', z: state.on ? 3 : 1,
          pressed: String(Boolean(state.on)),
          label: (owner ? this.owned(body.id, owner, data) : this.compositeName(body.id, data)) + ', ' + f.text
            + (body.retro ? (this._feminine.has(body.id) ? ', retrógrada' : ', retrógrado') : ''),
          pick: () => look.pick(track.side, body.id)
        });
        dots[(track.side === 'b' ? 'b' : 'a') + (state.dim ? 'Dim' : 'On')] += dotPath(this.point(exact, hub), 1.9);
      }
    }

    // Las líneas de aspecto se agrupan por tipo: las normales y la del aspecto abierto, más gruesa.
    const lw = desktop ? .62 : 1;
    const lineD = Object.fromEntries(Object.keys(this._lineStyles).map(type => [type, { base: '', bold: '' }]));
    for (const item of look.lines) {
      const { aspect } = item;
      if (!lineD[aspect.type]) continue;
      const lonA = synastry ? data.chartA.positions[aspect.a].lon : data.composite[aspect.a].lon;
      const lonB = synastry ? data.chartB.positions[aspect.b].lon : data.composite[aspect.b].lon;
      lineD[aspect.type][item.bold ? 'bold' : 'base'] += this.segment(lonA - asc, hub, lonB - asc, hub);
    }

    return {
      ...this.zodiac(), ringRotation, ringCounter: -ringRotation, hubR: hub,
      cuspsD: cuspSegments.filter((_, i) => i % 3 !== 0).join(''),
      axesD: cuspSegments.filter((_, i) => i % 3 === 0).join(''),
      houseNumbers, axisLabels, leadersD, markers, lineD, dots,
      lineBase: { width: ((look.base.strong ? 1.6 : 1.15) * lw).toFixed(2), opacity: look.base.opacity },
      lineBold: { width: (2.6 * lw).toFixed(2) },
      guideR: synastry ? 115 : 0
    };
  }

  /* ---------- Pantalla ---------- */
  renderVals() {
    const { mode, filter, open, more } = this.state;
    const synastry = mode === 'sin';
    const prefs = this.pointPrefs();
    const birthA = this.birth('a', prefs);
    const birthB = this.birth('b', prefs);
    const data = this.data(birthA, birthB, prefs);
    // Un punto que se acaba de ocultar deja de estar elegido.
    const tracks = { a: data.listA, b: data.listB, composite: data.compositeList };
    const focus = this.state.focus && (tracks[this.state.focus.side] || []).some(body => body.id === this.state.focus.id) ? this.state.focus : null;
    const { personA, personB } = data;
    const astro = this.astro();
    const signs = astro.SIGNS;
    const desktop = this.props && this.props.layout === 'desktop';
    const first = desktop ? 10 : 8;

    let tiles, card = null, rows, listAll, look, hint, listLabel, moreLabel = '', affinity, emptyText = '';
    if (synastry) {
      const counts = { armonia: 0, tension: 0, fusion: 0, chispa: 0 };
      data.synastry.forEach(a => { counts[a.family === 'conjuncion' ? 'fusion' : a.family] += 1; if (a.spark) counts.chispa += 1; });
      const inCategory = (a, id) => id === 'chispa' ? a.spark : id === 'fusion' ? a.family === 'conjuncion' : a.family === id;
      const focusSide = focus && focus.side !== 'composite' ? focus : null;
      // El filtro es un cuadro de color (armonía, tensión…) o un área abierta en «Afinidad por área».
      const area = filter && filter.startsWith('area-') ? data.areas.find(item => 'area-' + item.id === filter) || null : null;
      const category = this._categories[filter] ? filter : null;
      listAll = focusSide ? data.synastry.filter(a => (focusSide.side === 'a' ? a.a : a.b) === focusSide.id)
        : area ? this.areaAspects(area, data)
        : category ? data.synastry.filter(a => inCategory(a, category)) : data.synastry;
      const openAspect = data.synastry.find(a => a.key === open) || null;
      if (focusSide) card = this.planetCard(focusSide, data);
      else if (category) card = this.categoryCard(category, counts);
      affinity = this.affinity(true, data, focusSide ? null : filter, area ? listAll.length : 0);

      tiles = this._categoryOrder.map(id => {
        const c = this._categories[id];
        const on = filter === id && !focusSide;
        return {
          key: id, label: c.label, num: counts[id], bg: c.bg, ink: c.ink, pressed: String(on),
          aria: c.label + ': ' + counts[id] + (on ? '. Toca para ver todos los aspectos' : '. Toca para ver cuáles son'),
          shadow: on ? 'none' : '3px 3px 0 #2A1520', shift: on ? 'translate(3px,3px)' : 'none',
          icon: on ? 'M3 3l6 6M9 3 3 9' : 'M6 2.5v7M2.5 6h7', showIcon: true,
          pick: () => this.setState(s => ({ filter: s.filter === id && !s.focus ? null : id, focus: null, open: null, more: false }))
        };
      });

      const narrowed = Boolean(focusSide || filter);
      const shown = narrowed || more ? listAll : listAll.slice(0, first);
      rows = shown.map(aspect => {
        const isOpen = aspect.key === open;
        const type = astro.ASPECTS.find(t => t.id === aspect.type);
        const leading = this.owned(aspect.a, personA.name, data);
        const trailing = this.owned(aspect.b, personB.name, data);
        const orb = this.formatOrb(aspect.orb);
        return {
          key: aspect.key, isOpen, expanded: String(isOpen), regionId: 'vin-' + aspect.key,
          leading, trailing, middle: this._aspectGlyphs[aspect.type], icon: this._aspectIcons[aspect.type], showIcon: true, showGlyph: false,
          mark: '', markClass: 'glyph', markSize: '18px',
          meta: type.name + ' · orbe ' + orb + (aspect.spark ? ' · chispa' : ''),
          label: this.Art(leading) + ' y ' + this.art(trailing) + ' en ' + type.name.toLowerCase() + ', orbe ' + orb,
          bg: isOpen ? '#2A1520' : 'transparent', ink: isOpen ? '#F3C4B4' : '#2A1520',
          reading: isOpen ? this.aspectReading(aspect, data) : null,
          toggle: () => this.setState(s => ({ open: s.open === aspect.key ? null : aspect.key }))
        };
      });
      if (!narrowed && listAll.length > first) moreLabel = more ? 'Ver menos' : 'Ver los ' + (listAll.length - first) + ' aspectos restantes';

      // Qué se resalta en la rueda.
      const involved = new Set();
      const lineSet = narrowed ? listAll : data.synastry;
      if (openAspect) { involved.add('a-' + openAspect.a); involved.add('b-' + openAspect.b); }
      else if (narrowed) listAll.forEach(a => { involved.add('a-' + a.a); involved.add('b-' + a.b); });
      if (focusSide) involved.add(focusSide.side + '-' + focusSide.id);
      const anything = Boolean(openAspect || narrowed);
      look = {
        marker: (side, id) => ({
          on: openAspect ? (side === 'a' ? openAspect.a === id : openAspect.b === id) : focusSide ? focusSide.side === side && focusSide.id === id : false,
          dim: anything && !involved.has(side + '-' + id)
        }),
        pick: (side, id) => this.setState(s => {
          const same = s.focus && s.focus.side === side && s.focus.id === id;
          return { focus: same ? null : { side, id }, filter: null, open: null, more: false };
        }),
        lines: lineSet.map(aspect => ({ aspect, bold: aspect === openAspect })),
        base: { opacity: openAspect ? '.16' : narrowed ? '.95' : '.42', strong: narrowed && !openAspect }
      };
      hint = 'Toca un área, un planeta de la rueda, un cuadro de color o un aspecto de la lista para leerlo.';
      listLabel = focusSide ? 'Aspectos de ' + this.owned(focusSide.id, focusSide.side === 'a' ? personA.name : personB.name, data)
        : area ? 'Aspectos que cuentan para ' + this._areas[area.id].phrase
        : category ? 'Aspectos de ' + this._categories[category].label.toLowerCase() : 'Aspectos de sinastría';
      if (area) emptyText = 'Ningún aspecto entre los puntos a la vista cuenta para ' + this._areas[area.id].phrase + ': esta lectura sale de los signos, los ángulos o los puntos que no se ven.';
    } else {
      const elementOf = body => signs[body.sign].element;
      // Los elementos se cuentan con los diez planetas, como siempre: los puntos no cambian el temperamento.
      const planets = data.compositeList.filter(body => this._planetIds.has(body.id));
      const counts = Object.fromEntries(this._elementOrder.map(id => [id, planets.filter(body => elementOf(body) === id).length]));
      const element = this._elements[filter] ? filter : null;
      // O un tipo de vínculo abierto en «Tipo de vínculo»: los planetas que más lo marcan.
      const bond = filter && filter.startsWith('tipo-') ? data.bonds.find(item => 'tipo-' + item.id === filter) || null : null;
      const marked = bond ? this.bondBodies(bond, data) : null;
      listAll = element ? planets.filter(body => elementOf(body) === element) : marked ? marked.bodies : data.compositeList;
      const listed = new Set(listAll.map(body => body.id));
      if (element) card = this.elementCard(element, data);
      affinity = this.affinity(false, data, filter, marked ? listAll.length : 0);
      tiles = this._elementOrder.map(id => {
        const e = this._elements[id];
        const on = element === id;
        return {
          key: id, label: e.label, num: counts[id], bg: e.bg, ink: '#2A1520', pressed: String(on),
          aria: e.label + ': ' + counts[id] + (counts[id] === 1 ? ' planeta' : ' planetas') + (on ? '. Toca para ver todos' : '. Toca para ver cuáles son'),
          shadow: on ? 'none' : '3px 3px 0 #2A1520', shift: on ? 'translate(3px,3px)' : 'none',
          icon: on ? 'M3 3l6 6M9 3 3 9' : e.icon, showIcon: true,
          pick: () => this.setState(s => ({ filter: s.filter === id ? null : id, open: null }))
        };
      });
      const openBody = data.compositeList.find(body => 'c-' + body.id === open) || null;
      rows = listAll.map(body => {
        const key = 'c-' + body.id;
        const isOpen = key === open;
        const house = data.houses ? astro.houseOf(body.lon, data.houses.cusps) : 0;
        const name = this.compositeName(body.id, data);
        const f = astro.fmt(body.lon);
        return {
          key, isOpen, expanded: String(isOpen), regionId: 'vin-' + key,
          leading: name + ' en ' + f.signName, trailing: '', middle: '', icon: '', showIcon: false, showGlyph: true,
          mark: data.byId[body.id].glyph || data.byId[body.id].short,
          markClass: data.byId[body.id].glyph ? 'glyph' : 'abbr', markSize: data.byId[body.id].glyph ? '18px' : '10.5px',
          meta: f.deg + '°' + (house ? ' · casa ' + house : '') + ' · ' + this._elements[elementOf(body)].label.toLowerCase(),
          label: name + ' en ' + f.signName + (house ? ', casa ' + house : ''),
          bg: isOpen ? '#2A1520' : 'transparent', ink: isOpen ? '#F3C4B4' : '#2A1520',
          reading: isOpen ? this.compositeReading(body, data) : null,
          toggle: () => this.setState(s => ({ open: s.open === key ? null : key }))
        };
      });
      const partners = new Set();
      if (openBody) data.compositeAspects.forEach(a => { if (a.a === openBody.id) partners.add(a.b); if (a.b === openBody.id) partners.add(a.a); });
      look = {
        marker: (side, id) => ({
          on: openBody ? openBody.id === id : false,
          dim: openBody ? openBody.id !== id && !partners.has(id) : element || marked ? !listed.has(id) : false
        }),
        pick: (side, id) => this.setState(s => ({
          open: s.open === 'c-' + id ? null : 'c-' + id,
          filter: s.filter && !((this._planetIds.has(id) && elementOf(data.composite[id]) === s.filter) || (marked && listed.has(id))) ? null : s.filter
        })),
        lines: data.compositeAspects
          .filter(a => openBody ? a.a === openBody.id || a.b === openBody.id : marked ? marked.pairs.has(a.a + '|' + a.b) : true)
          .map(aspect => ({ aspect, bold: false })),
        base: { opacity: openBody || marked ? '.95' : '.4', strong: Boolean(openBody || marked) }
      };
      hint = 'Toca un tipo de vínculo, un planeta de la rueda, un elemento o un planeta de la lista para ver qué dice de la relación.';
      listLabel = element ? 'Planetas en signos de ' + this._elements[element].label.toLowerCase()
        : bond ? 'Lo que lo vuelve un vínculo ' + this._bonds[bond.id].phrase
        : listAll.length > planets.length ? 'Planetas y puntos de la carta compuesta' : 'Planetas de la carta compuesta';
      if (bond) emptyText = 'Ninguno de los planetas a la vista lo marca: esta lectura sale de los elementos, los signos o los puntos que no se ven.';
    }

    const inner = this.state.swapped ? personB : personA;
    const outer = this.state.swapped ? personA : personB;
    const legend = [{ key: 'in', color: inner.color, labelFull: inner.name + ', dentro' }, { key: 'out', color: outer.color, labelFull: outer.name + ', fuera' }];
    const total = data.synastry.length;
    return {
      title: personA.name + ' y ' + personB.name,
      subtitle: synastry ? 'Sinastría / ' + (total === 1 ? '1 aspecto' : total + ' aspectos') : data.houses ? 'Compuesta / casas Placidus' : 'Compuesta / sin casas',
      people: [this.personFields('a', birthA), this.personFields('b', birthB)],
      showLegend: synastry, legend,
      sinBg: synastry ? '#2A1520' : 'transparent', sinInk: synastry ? '#F3C4B4' : '#2A1520',
      compBg: synastry ? 'transparent' : '#2A1520', compInk: synastry ? '#2A1520' : '#F3C4B4',
      swapBg: synastry && this.state.swapped ? '#2A1520' : 'transparent', swapInk: synastry && this.state.swapped ? '#F3C4B4' : '#2A1520',
      sinPressed: String(synastry), compPressed: String(!synastry), swapPressed: String(synastry && this.state.swapped), swapDisabled: !synastry,
      selectSin: () => { if (!synastry) this.setState({ mode: 'sin', filter: null, focus: null, open: null, more: false }); },
      selectComp: () => { if (synastry) this.setState({ mode: 'comp', filter: null, focus: null, open: null, more: false }); },
      swap: () => { if (synastry) this.setState(state => ({ swapped: !state.swapped })); },
      wheelLabel: synastry ? 'Rueda de sinastría. ' + legend.map(person => person.labelFull).join('. ') : 'Rueda de la carta compuesta',
      scoresLabel: synastry ? 'Tipos de aspecto' : 'Elementos de la carta compuesta',
      tiles, hint, showHint: !card,
      showCard: Boolean(card),
      card: card ? {
        ...card, showHouse: Boolean(card.houseTitle), showFoot: Boolean(card.foot),
        close: () => this.setState({ filter: null, focus: null, open: null, more: false })
      } : null,
      listLabel, rows, emptyList: rows.length === 0,
      emptyText: !prefs.points.length ? 'Elige qué puntos ver en «Puntos de la carta».'
        : emptyText || (synastry ? 'No hay aspectos de este tipo entre sus cartas.' : 'Ningún planeta de la compuesta está en este elemento.'),
      affinity,
      extras: synastry ? this.extras(data) : null, showExtras: synastry,
      compExtras: synastry ? null : this.cachedCompositeExtras(data), showCompExtras: !synastry,
      mine: this.peopleBlock(data, prefs),
      showMore: Boolean(moreLabel), moreLabel,
      pointsPanel: this.pointsPanel(prefs, data),
      toggleMore: () => this.setState(s => ({ more: !s.more, open: s.more ? null : s.open })),
      ...this.wheel(synastry, data, look)
    };
  }
}
return Object.assign({"id":"vinculos","bg":"#F3C4B4","ink":"#2A1520","layouts":[{"w":390,"h":844,"mobile":true,"css":":host{all:initial;display:block;-webkit-font-smoothing:antialiased}\n.ab-root{background:none!important}.ab-root>.grain{display:none!important}\n:host{margin:0;background:#F3C4B4}\na{color:#2A1520}\n.grain{position:absolute;inset:0;pointer-events:none;background-image:url(img/grain.svg);mix-blend-mode:overlay;opacity:.55}\n.glyph{font-family:'Noto Sans Symbols','Apple Symbols','Segoe UI Symbol',sans-serif;font-variant-emoji:text;font-weight:700;line-height:1;font-style:normal}\n.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.chip{transition:background-color .2s,color .2s}\n.chip:hover:not(:disabled):not([aria-pressed='true']){background-color:rgba(42,21,32,.1)}\n.v-sum{list-style:none;transition:background-color .2s}\n.v-sum::-webkit-details-marker{display:none}\n.v-sum:hover{background-color:rgba(42,21,32,.08)}\n.chev{transition:transform .25s cubic-bezier(.2,.8,.2,1)}\ndetails[open] .chev,[aria-expanded='true'] .chev{transform:rotate(180deg)}\n.field{display:block;width:100%;height:40px;box-sizing:border-box;padding:0 1px;border:0;border-bottom:1.5px solid #2A1520;border-radius:0;background:transparent;color:#2A1520;font:16px 'Inter Tight',system-ui,sans-serif}\n.field:disabled{opacity:.45}\n.lbl{display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase}\n.chip:disabled{cursor:default;opacity:.5}\n:focus-visible{outline:2px solid #2A1520;outline-offset:2px}\n.dark-focus:focus-visible{outline:2px solid #F2DC8F;outline-offset:1px}\n.tile{transition:transform .15s cubic-bezier(.2,.8,.2,1),box-shadow .15s cubic-bezier(.2,.8,.2,1)}\n.tile:active{transform:translate(3px,3px)!important;box-shadow:none!important}\n.mk{transition:left .45s cubic-bezier(.2,.8,.2,1),top .45s cubic-bezier(.2,.8,.2,1),opacity .2s}\n.mk:hover .dot{outline:2px solid #F8E6EE;outline-offset:1px}\n.row-btn{transition:background-color .2s,color .2s}\n.row-btn[aria-expanded='false']:hover{background-color:rgba(42,21,32,.08)}\n.bar{transition:width .5s cubic-bezier(.2,.8,.2,1)}\n.reading{animation:rd .24s cubic-bezier(.2,.8,.2,1)}\n@keyframes rd{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}\n.rp{margin:0 0 12px;font-size:16px;line-height:1.5}\n.rnote{margin:0 0 4px;padding-left:12px;border-left:2px solid #2A1520;font-size:15px;line-height:1.45}\n.rblock{margin:16px 0 0;padding-top:14px;border-top:1px dashed rgba(42,21,32,.5)}\n.rh{display:flex;align-items:center;gap:9px;margin:0 0 8px;font:600 15px/1.3 'Inter Tight',system-ui,sans-serif}\n.rh-dot{display:grid;place-items:center;flex:none;width:24px;height:24px;box-sizing:border-box;border:1.5px solid #2A1520;border-radius:50%;font-size:13px}\n.rlist{list-style:none;margin:0 0 8px;padding:0}\n.rlist li{display:grid;grid-template-columns:16px minmax(0,1fr);gap:9px;padding:9px 0;border-top:1px solid rgba(42,21,32,.25);font-size:15px;line-height:1.4}\n.ask{margin:16px 0 8px;padding:12px 14px;border:1.5px solid #2A1520;font-size:16px;font-weight:500;line-height:1.4}\n.ask b{display:block;margin-bottom:4px;font:400 10px/1.4 'Space Mono',monospace;letter-spacing:.16em;text-transform:uppercase}\n.abbr{font-family:'Inter Tight',system-ui,sans-serif;font-weight:700;line-height:1;letter-spacing:-.02em;font-style:normal}\n.rh-dot.abbr{font-size:8.5px}\n.v-check:hover>span:first-child{background-color:rgba(42,21,32,.16)}\n.v-check[aria-checked=\"true\"]:hover>span:first-child{background-color:#2A1520;filter:brightness(1.4)}\n.v-link{min-height:32px;padding:0 2px;border:0;background:transparent;color:#2A1520;font:11px/1.25 'Space Mono',monospace;text-decoration:underline;text-underline-offset:2px;cursor:pointer}\n.v-link:hover{text-decoration-thickness:2px}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}\n}\n.city{position:relative}\n.city-input{padding-right:28px;text-overflow:ellipsis}\n.city-input::placeholder{color:#2A1520;opacity:.5}\n.city-icon{position:absolute;right:4px;bottom:13px;pointer-events:none;color:#2A1520}\n.city-pop{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:30;background:#F8E6EE;color:#2A1520;border:1.5px solid #2A1520;box-shadow:3px 3px 0 #2A1520}\n.city-pop.up{top:auto;bottom:46px}\n.city-list{list-style:none;margin:0;padding:2px 0}\n.city-opt{display:flex;align-items:center;min-height:44px;padding:0 12px;font:16px/1.25 'Inter Tight',system-ui,sans-serif;cursor:pointer}\n.city-opt:hover{background:rgba(42,21,32,.1)}\n.city-opt[aria-selected=\"true\"]{background:#2A1520;color:#F8E6EE}\n.city-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.city-text b{font-weight:700}\n.city-country{opacity:.72}\n.city-note{margin:0;padding:9px 12px 10px;border-top:1px dashed rgba(42,21,32,.5);font-size:14px;line-height:1.3}\n","tpl":[{"e":"div","a":[["class","ab-root"],["style","position:relative;width:390px;overflow:clip;display:flex;flex-direction:column;background:#F3C4B4;color:#2A1520;font-family:'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"div","a":[["class","grain"]],"c":[]},"\n",{"e":"main","a":[["style","position:relative;flex:1 0 auto;padding:16px 18px 30px"]],"c":["\n",{"e":"h1","a":[["style","margin:0;padding-bottom:.06em;font-size:34px;font-weight:400;line-height:1.05;letter-spacing:-.045em"]],"c":[{"t":["","title",""]}]},"\n",{"e":"p","a":[["style","margin:6px 0 0;font:11px/1.25 'Space Mono',monospace;letter-spacing:.16em;text-transform:uppercase"]],"c":[{"t":["","subtitle",""]}]},"\n",{"e":"section","a":[["aria-label","Datos de nacimiento"],["style","margin-top:16px;border-top:1.5px solid #2A1520"]],"c":["\n",{"for":"people","as":"person","c":["\n",{"e":"details","a":[["style","border-bottom:1.5px solid #2A1520"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:52px;padding:0 2px;cursor:pointer"]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["flex:none;width:12px;height:12px;box-sizing:border-box;border:1.5px solid #2A1520;border-radius:50%;background:","person.color",""]}]],"c":[]},"\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:16px;font-weight:600"]],"c":[{"t":["","person.heading",""]}]},"\n",{"e":"span","a":[["style","flex:none;margin-left:auto;font:11px 'Space Mono',monospace;letter-spacing:.06em"]],"c":[{"t":["","person.summary",""]}]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","flex:none"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;gap:14px;padding:4px 2px 18px"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Nombre"]},"\n",{"e":"input","a":[["type","text"],["class","field"],["value",{"w":"person.name"}],["onChange",{"on":"change","w":"person.setName"}],["autocomplete","off"]],"c":[]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:14px"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Fecha"]},"\n",{"e":"input","a":[["type","date"],["class","field"],["value",{"w":"person.dateStr"}],["onChange",{"on":"change","w":"person.setDate"}],["aria-invalid",{"w":"person.dateInvalid"}],["aria-describedby",{"w":"person.dateNoticeId"}]],"c":[]},"\n"]},"\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Hora"]},"\n",{"e":"input","a":[["type","time"],["class","field"],["value",{"w":"person.timeStr"}],["onChange",{"on":"change","w":"person.setTime"}],["disabled",{"w":"person.noTime"}],["aria-invalid",{"w":"person.timeInvalid"}],["aria-describedby",{"p":["","person.timeNoticeId"," ","person.timeNoteId",""]}]],"c":[]},"\n"]},"\n"]},"\n",{"e":"p","a":[["id",{"w":"person.dateNoticeId"}],["aria-live","polite"],["style",{"p":["display:","person.dateNotice.display",";margin:-6px 0 0;font-size:14px;font-weight:600;line-height:1.2"]}]],"c":[{"t":["","person.dateNotice.text",""]}]},"\n",{"e":"p","a":[["id",{"w":"person.timeNoticeId"}],["aria-live","polite"],["style",{"p":["display:","person.timeNotice.display",";margin:-6px 0 0;font-size:14px;font-weight:600;line-height:1.2"]}]],"c":[{"t":["","person.timeNotice.text",""]}]},"\n",{"e":"div","a":[["class","city"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Ciudad"]},"\n",{"e":"input","a":[["type","text"],["class","field city-input"],["id",{"w":"person.city.id"}],["value",{"w":"person.city.value"}],["placeholder",{"w":"person.city.placeholder"}],["role","combobox"],["aria-autocomplete","list"],["aria-expanded",{"w":"person.city.expanded"}],["aria-controls",{"w":"person.city.listId"}],["aria-activedescendant",{"w":"person.city.activeId"}],["autocomplete","off"],["autocapitalize","words"],["spellcheck","false"],["enterkeyhint","done"],["onFocus",{"on":"focus","w":"person.city.focus"}],["onBlur",{"on":"blur","w":"person.city.blur"}],["onInput",{"on":"input","w":"person.city.type"}],["onKeyDown",{"on":"keydown","w":"person.city.keys"}]],"c":[]},"\n"]},"\n",{"e":"svg","a":[["class","city-icon"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"]],"c":[{"e":"circle","a":[["cx","6"],["cy","6"],["r","4.2"]],"c":[]},{"e":"path","a":[["d","M9.2 9.2l3.3 3.3"]],"c":[]}]},"\n",{"if":"person.city.open","c":["\n",{"e":"div","a":[["class",{"w":"person.city.popClass"}],["onMouseDown",{"on":"mousedown","w":"person.city.hold"}]],"c":["\n",{"if":"person.city.hasOptions","c":["\n",{"e":"ul","a":[["class","city-list"],["role","listbox"],["id",{"w":"person.city.listId"}],["aria-label","Ciudades que coinciden"]],"c":["\n",{"for":"person.city.options","as":"o","c":["\n",{"e":"li","a":[["class","city-opt"],["role","option"],["id",{"w":"o.id"}],["aria-selected",{"w":"o.selected"}],["onClick",{"on":"click","w":"o.pick"}]],"c":[{"e":"span","a":[["class","city-text"]],"c":[{"t":["","o.before",""]},{"e":"b","a":[],"c":[{"t":["","o.match",""]}]},{"t":["","o.after",""]},{"e":"span","a":[["class","city-country"]],"c":[{"t":["","o.country",""]}]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"person.city.more","c":[{"e":"p","a":[["class","city-note"]],"c":[{"t":["","person.city.more",""]}]}]},"\n",{"if":"person.city.empty","c":[{"e":"p","a":[["class","city-note"],["role","status"]],"c":["No está en la lista todavía. Elige la ciudad más cercana."]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"person.toggleTime"}],["aria-pressed",{"w":"person.timePressed"}],["style","display:flex;align-items:center;align-self:flex-start;gap:10px;min-height:44px;padding:0;border:0;background:transparent;color:#2A1520;font:500 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;width:20px;height:20px;box-sizing:border-box;border:1.5px solid #2A1520;background:","person.timeMark",";color:#F3C4B4"]}]],"c":["\n",{"e":"svg","a":[["width","14"],["height","14"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["opacity:","person.timeCheck",""]}]],"c":[{"e":"path","a":[["d","M2.4 6l2.2 2.2 4.8-4.8"]],"c":[]}]},"\n"]},"\nNo sé la hora\n"]},"\n",{"e":"p","a":[["id",{"w":"person.timeNoteId"}],["style",{"p":["display:","person.timeNoteDisplay",";margin:-8px 0 0;font-size:14px;line-height:1.25"]}]],"c":["Sin hora exacta no hay casas ni Ascendente, y la Luna puede variar unos grados."]},"\n"]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1.5px solid #2A1520"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:52px;padding:0 2px;cursor:pointer"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["style","flex:none"]],"c":[{"e":"circle","a":[["cx","6"],["cy","6"],["r","5.25"],["stroke","#2A1520"],["stroke-width","1.5"]],"c":[]},{"e":"circle","a":[["cx","6"],["cy","6"],["r","1.7"],["fill","#2A1520"]],"c":[]}]},"\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:16px;font-weight:600"]],"c":["Puntos de la carta"]},"\n",{"e":"span","a":[["style","flex:none;margin-left:auto;font:11px 'Space Mono',monospace;letter-spacing:.06em"]],"c":[{"t":["","pointsPanel.count",""]}]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","flex:none"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"e":"div","a":[["style","padding:0 2px 16px"]],"c":["\n",{"for":"pointsPanel.groups","as":"g","c":["\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"g.name"}],["key",{"w":"g.key"}],["style","padding:4px 0 8px;border-top:1px solid rgba(42,21,32,.3)"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:center;justify-content:space-between;gap:10px"]],"c":["\n",{"e":"h3","a":[["class","lbl"],["style","margin:0"]],"c":[{"t":["","g.name",""]}]},"\n",{"e":"button","a":[["type","button"],["class","v-link"],["onClick",{"on":"click","w":"g.toggle"}],["aria-label",{"w":"g.toggleAria"}]],"c":[{"t":["","g.toggleLabel",""]}]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:10px"]],"c":["\n",{"for":"g.items","as":"it","c":["\n",{"e":"button","a":[["type","button"],["role","checkbox"],["class","v-check"],["key",{"w":"it.key"}],["onClick",{"on":"click","w":"it.pick"}],["aria-checked",{"w":"it.checked"}],["style",{"p":["display:flex;align-items:center;gap:8px;min-width:0;min-height:36px;padding:0;border:0;background:transparent;color:#2A1520;font:500 15px 'Inter Tight',system-ui,sans-serif;text-align:left;cursor:pointer;opacity:","it.dim",""]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;flex:none;width:18px;height:18px;box-sizing:border-box;border:1.5px solid #2A1520;background:","it.box",";color:#F3C4B4"]}]],"c":[{"e":"svg","a":[["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.8"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["opacity:","it.check",""]}]],"c":[{"e":"path","a":[["d","M2.4 6l2.2 2.2 4.8-4.8"]],"c":[]}]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","display:grid;place-items:center;flex:none;width:20px;height:20px;border-radius:50%;background:#2A1520;color:#F8E6EE"]],"c":[{"e":"span","a":[["class",{"w":"it.markClass"}],["style",{"p":["font-size:","it.markSize",""]}]],"c":[{"t":["","it.mark",""]}]}]},"\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","it.name",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;gap:8px;padding-top:12px;border-top:1.5px solid #2A1520"]],"c":["\n",{"for":"pointsPanel.options","as":"o","c":["\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"o.label"}],["key",{"w":"o.key"}],["style","display:grid;grid-template-columns:70px minmax(0,1fr) minmax(0,1fr);align-items:center"]],"c":["\n",{"e":"span","a":[["style","font-size:15px;font-weight:600"]],"c":[{"t":["","o.label",""]}]},"\n",{"for":"o.choices","as":"c","c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["key",{"w":"c.key"}],["onClick",{"on":"click","w":"c.pick"}],["aria-pressed",{"w":"c.pressed"}],["style",{"p":["min-height:36px;padding:0 4px;border:1.5px solid #2A1520;border-left-width:","c.edge",";background:","c.bg",";color:","c.fg",";font:10px/1.2 'Space Mono',monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","c.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:4px 0 0;font-size:14px;line-height:1.35"]],"c":[{"t":["","pointsPanel.note",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["role","group"],["aria-label","Tipo de carta"],["style","display:flex;margin-top:18px"]],"c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"selectSin"}],["aria-pressed",{"w":"sinPressed"}],["style",{"p":["flex:1;box-sizing:border-box;height:44px;padding:0 8px;border:1.5px solid #2A1520;background:","sinBg",";color:","sinInk",";font:600 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]}]],"c":["Sinastría"]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"selectComp"}],["aria-pressed",{"w":"compPressed"}],["style",{"p":["flex:1;box-sizing:border-box;height:44px;padding:0 8px;border:1.5px solid #2A1520;border-left:0;background:","compBg",";color:","compInk",";font:600 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]}]],"c":["Compuesta"]},"\n"]},"\n",{"e":"section","a":[["aria-label",{"w":"wheelLabel"}],["style","position:relative;width:354px;height:354px;margin-top:16px;isolation:isolate;background:#4B2D42;border-radius:50%"]],"c":["\n",{"e":"div","a":[["aria-hidden","true"],["style",{"p":["position:absolute;inset:0;pointer-events:none;transform:rotate(","ringRotation","deg);transition:transform .5s cubic-bezier(.2,.8,.2,1)"]}]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","354"],["height","354"],["viewBox","0 0 330 330"],["style","position:absolute;inset:0"]],"c":["\n",{"e":"path","a":[["d",{"w":"ringFuegoD"}],["fill","#E5937F"],["stroke","#4B2D42"],["stroke-width",".9"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"ringTierraD"}],["fill","#C2D1A9"],["stroke","#4B2D42"],["stroke-width",".9"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"ringAireD"}],["fill","#F2DC8F"],["stroke","#4B2D42"],["stroke-width",".9"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"ringAguaD"}],["fill","#A9C8D8"],["stroke","#4B2D42"],["stroke-width",".9"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"ticksD"}],["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".4"],["stroke-width",".8"]],"c":[]},"\n"]},"\n",{"for":"signs","as":"s","c":["\n",{"e":"span","a":[["class","glyph"],["style",{"p":["position:absolute;left:","s.x","%;top:","s.y","%;transform:translate(-50%,-50%) rotate(","ringCounter","deg);transition:transform .5s cubic-bezier(.2,.8,.2,1);color:#2A1520;font-size:13px"]}]],"c":[{"t":["","s.glyph",""]}]},"\n"]},"\n"]},"\n",{"e":"svg","a":[["aria-hidden","true"],["width","354"],["height","354"],["viewBox","0 0 330 330"],["style","position:absolute;inset:0;pointer-events:none"],["fill","none"]],"c":["\n",{"e":"circle","a":[["cx","165"],["cy","165"],["r",{"w":"guideR"}],["stroke","#F8E6EE"],["stroke-opacity",".24"],["stroke-width",".8"]],"c":[]},"\n",{"e":"circle","a":[["cx","165"],["cy","165"],["r",{"w":"hubR"}],["stroke","#F8E6EE"],["stroke-opacity",".3"],["stroke-width",".8"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"cuspsD"}],["stroke","#F8E6EE"],["stroke-width",".7"],["stroke-opacity",".17"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"axesD"}],["stroke","#F8E6EE"],["stroke-width","1.2"],["stroke-opacity",".5"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"leadersD"}],["stroke","#F8E6EE"],["stroke-opacity",".5"],["stroke-width",".7"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.opposition.base"}],["stroke","#E5937F"],["stroke-width",{"w":"lineBase.width"}],["stroke-linecap","round"],["opacity",{"w":"lineBase.opacity"}]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.square.base"}],["stroke","#E5937F"],["stroke-width",{"w":"lineBase.width"}],["stroke-dasharray","5 4"],["stroke-linecap","round"],["opacity",{"w":"lineBase.opacity"}]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.trine.base"}],["stroke","#A9C8D8"],["stroke-width",{"w":"lineBase.width"}],["stroke-linecap","round"],["opacity",{"w":"lineBase.opacity"}]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.sextile.base"}],["stroke","#C2D1A9"],["stroke-width",{"w":"lineBase.width"}],["stroke-dasharray","3 3"],["stroke-linecap","round"],["opacity",{"w":"lineBase.opacity"}]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.opposition.bold"}],["stroke","#E5937F"],["stroke-width",{"w":"lineBold.width"}],["stroke-linecap","round"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.square.bold"}],["stroke","#E5937F"],["stroke-width",{"w":"lineBold.width"}],["stroke-dasharray","5 4"],["stroke-linecap","round"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.trine.bold"}],["stroke","#A9C8D8"],["stroke-width",{"w":"lineBold.width"}],["stroke-linecap","round"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.sextile.bold"}],["stroke","#C2D1A9"],["stroke-width",{"w":"lineBold.width"}],["stroke-dasharray","3 3"],["stroke-linecap","round"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"dots.aOn"}],["fill","#F8E6EE"],["opacity",".95"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"dots.aDim"}],["fill","#F8E6EE"],["opacity",".35"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"dots.bOn"}],["fill","#F2DC8F"],["opacity",".95"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"dots.bDim"}],["fill","#F2DC8F"],["opacity",".35"]],"c":[]},"\n"]},"\n",{"for":"houseNumbers","as":"house","c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","house.x","%;top:","house.y","%;transform:translate(-50%,-50%);pointer-events:none;color:#F8E6EE;opacity:.62;font:8px/1 'Space Mono',monospace"]}]],"c":[{"t":["","house.label",""]}]},"\n"]},"\n",{"for":"axisLabels","as":"axis","c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","axis.x","%;top:","axis.y","%;transform:translate(-50%,-50%);pointer-events:none;color:#F8E6EE;font:8px/1 'Space Mono',monospace;letter-spacing:.06em"]}]],"c":[{"t":["","axis.label",""]}]},"\n"]},"\n",{"for":"markers","as":"m","c":["\n",{"e":"button","a":[["type","button"],["class","mk dark-focus"],["key",{"w":"m.key"}],["onClick",{"on":"click","w":"m.pick"}],["aria-label",{"w":"m.label"}],["aria-pressed",{"w":"m.pressed"}],["style",{"p":["position:absolute;left:","m.x","%;top:","m.y","%;z-index:","m.z",";display:grid;place-items:center;width:","m.hit","px;height:","m.hit","px;margin:","m.half","px 0 0 ","m.half","px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;opacity:","m.opacity",""]}]],"c":["\n",{"e":"span","a":[["class","dot"],["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;width:","m.size","px;height:","m.size","px;border-radius:50%;background:","m.bg",";color:","m.ink",";box-shadow:","m.ring",";transition:box-shadow .2s"]}]],"c":[{"e":"span","a":[["class",{"w":"m.markClass"}],["style",{"p":["font-size:","m.font","px"]}]],"c":[{"t":["","m.glyph",""]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"showLegend","c":["\n",{"e":"div","a":[["style","display:flex;align-items:center;gap:10px;margin-top:12px"]],"c":["\n",{"e":"div","a":[["style","display:flex;flex-wrap:wrap;gap:6px 16px;flex:1;min-width:0;font:11px/1.2 'Space Mono',monospace;letter-spacing:.1em;text-transform:uppercase"]],"c":["\n",{"for":"legend","as":"person","c":["\n",{"e":"span","a":[["style","display:inline-flex;align-items:center;gap:7px"]],"c":[{"e":"span","a":[["aria-hidden","true"],["style",{"p":["flex:none;width:12px;height:12px;box-sizing:border-box;border:1.5px solid #2A1520;border-radius:50%;background:","person.color",""]}]],"c":[]},{"t":["","person.labelFull",""]}]},"\n"]},"\n"]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"swap"}],["aria-label","Cambiar quién va dentro"],["aria-pressed",{"w":"swapPressed"}],["style",{"p":["display:grid;place-items:center;flex:none;width:44px;height:44px;box-sizing:border-box;padding:0;border:1.5px solid #2A1520;background:","swapBg",";color:","swapInk",";cursor:pointer"]}]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","22"],["height","22"],["viewBox","0 0 22 22"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 7h15m-4-4 4 4-4 4m4 4h-15m4-4-4 4 4 4"]],"c":[]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-labelledby","vin-afinidad"],["style","margin-top:20px"]],"c":["\n",{"e":"h2","a":[["id","vin-afinidad"],["style","margin:0;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":[{"t":["","affinity.title",""]}]},"\n",{"e":"p","a":[["style","margin:6px 0 10px;font-size:16px;line-height:1.3;font-weight:500"]],"c":[{"t":["","affinity.lead",""]}]},"\n",{"e":"div","a":[["style","border-top:1.5px solid #2A1520"]],"c":["\n",{"for":"affinity.rows","as":"r","c":["\n",{"e":"div","a":[["key",{"w":"r.key"}],["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"button","a":[["type","button"],["class","row-btn"],["onClick",{"on":"click","w":"r.toggle"}],["aria-expanded",{"w":"r.expanded"}],["aria-controls",{"w":"r.regionId"}],["aria-label",{"w":"r.aria"}],["style",{"p":["display:grid;grid-template-columns:106px minmax(0,1fr) 40px 14px;align-items:center;gap:10px;width:100%;min-height:40px;box-sizing:border-box;padding:4px 6px;border:0;background:","r.bg",";color:","r.ink",";text-align:left;cursor:pointer;font:inherit"]}]],"c":["\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:500 15px/1.2 'Inter Tight',system-ui,sans-serif"]],"c":[{"t":["","r.label",""]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","position:relative;display:block;height:6px;box-sizing:border-box;border:1px solid currentColor"]],"c":[{"e":"span","a":[["class","bar"],["style",{"p":["position:absolute;left:0;top:0;bottom:0;width:","r.width",";background:currentColor"]}]],"c":[]}]},"\n",{"e":"span","a":[["style","text-align:right;white-space:nowrap;font:600 15px/1 'Inter Tight',system-ui,sans-serif;font-variant-numeric:tabular-nums"]],"c":[{"t":["","r.pctText",""]}]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"if":"r.isOpen","c":["\n",{"e":"div","a":[["id",{"w":"r.regionId"}],["class","reading"],["style","padding:14px 4px 8px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":[{"t":["","r.reading.about",""]}]},"\n",{"e":"p","a":[["class","rp"],["style","margin-top:12px"]],"c":[{"t":["","r.reading.text",""]}]},"\n",{"if":"r.reading.showPlus","c":["\n",{"e":"div","a":[["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","r.reading.plusTitle",""]}]},"\n",{"e":"ul","a":[["class","rlist"]],"c":["\n",{"for":"r.reading.plus","as":"x","c":["\n",{"e":"li","a":[["key",{"w":"x.key"}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.8"],["stroke-linecap","round"],["style","margin-top:3px"]],"c":[{"e":"path","a":[["d",{"w":"x.icon"}]],"c":[]}]},{"e":"span","a":[],"c":[{"t":["","x.text",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"r.reading.showMinus","c":["\n",{"e":"div","a":[["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","r.reading.minusTitle",""]}]},"\n",{"e":"ul","a":[["class","rlist"]],"c":["\n",{"for":"r.reading.minus","as":"x","c":["\n",{"e":"li","a":[["key",{"w":"x.key"}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.8"],["stroke-linecap","round"],["style","margin-top:3px"]],"c":[{"e":"path","a":[["d",{"w":"x.icon"}]],"c":[]}]},{"e":"span","a":[],"c":[{"t":["","x.text",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"r.reading.ask","c":["\n",{"e":"div","a":[["class","ask"]],"c":[{"e":"b","a":[],"c":["Para conversar"]},{"t":["","r.reading.ask",""]}]},"\n"]},"\n",{"if":"r.reading.foot","c":["\n",{"e":"p","a":[["style","margin:12px 0 4px;font:11px/1.45 'Space Mono',monospace;letter-spacing:.04em"]],"c":[{"t":["","r.reading.foot",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:8px 0 0;font-size:13px;line-height:1.35"]],"c":[{"t":["","affinity.note",""]}]},"\n"]},"\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"scoresLabel"}],["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:20px;padding:0 3px 3px 0"]],"c":["\n",{"for":"tiles","as":"t","c":["\n",{"e":"button","a":[["type","button"],["class","tile"],["key",{"w":"t.key"}],["onClick",{"on":"click","w":"t.pick"}],["aria-pressed",{"w":"t.pressed"}],["aria-label",{"w":"t.aria"}],["style",{"p":["display:flex;flex-direction:column;justify-content:space-between;height:72px;box-sizing:border-box;padding:8px 8px 7px;border:1.5px solid #2A1520;background:","t.bg",";color:","t.ink",";box-shadow:","t.shadow",";transform:","t.shift",";text-align:left;cursor:pointer;font:inherit"]}]],"c":["\n",{"e":"span","a":[["style","display:flex;align-items:center;justify-content:space-between;gap:2px;width:100%"]],"c":[{"e":"span","a":[["style","font:9px/1 'Space Mono',monospace;letter-spacing:.09em;text-transform:uppercase"]],"c":[{"t":["","t.label",""]}]},{"e":"svg","a":[["aria-hidden","true"],["width","11"],["height","11"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","flex:none"]],"c":[{"e":"path","a":[["d",{"w":"t.icon"}]],"c":[]}]}]},"\n",{"e":"span","a":[["style","font:900 38px/.8 'Big Shoulders Display',sans-serif"]],"c":[{"t":["","t.num",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"showCard","c":["\n",{"e":"section","a":[["aria-live","polite"],["style",{"p":["margin-top:18px;padding:14px 16px 6px;border:1.5px solid #2A1520;background:","card.bg",";color:","card.ink",""]}]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:center;justify-content:space-between;gap:10px"]],"c":["\n",{"e":"span","a":[["style","font:10px/1 'Space Mono',monospace;letter-spacing:.16em;text-transform:uppercase"]],"c":[{"t":["","card.kicker",""]}]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"card.close"}],["aria-label","Quitar la selección"],["style","display:grid;place-items:center;width:36px;height:36px;margin:-8px -10px -8px 0;padding:0;border:0;background:transparent;color:inherit;cursor:pointer"]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"]],"c":[{"e":"path","a":[["d","M2.5 2.5l7 7M9.5 2.5l-7 7"]],"c":[]}]}]},"\n"]},"\n",{"e":"h2","a":[["style","margin:8px 0 10px;font-size:25px;line-height:1.05;font-weight:400;letter-spacing:-.035em"]],"c":[{"t":["","card.title",""]}]},"\n",{"for":"card.paras","as":"p","c":["\n",{"e":"p","a":[["class","rp"]],"c":[{"t":["","p",""]}]},"\n"]},"\n",{"if":"card.showHouse","c":["\n",{"e":"p","a":[["class","rp"]],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","card.houseTitle",""]}]},{"t":[" ","card.houseText",""]}]},"\n"]},"\n",{"if":"card.showFoot","c":["\n",{"e":"p","a":[["style","margin:0 0 10px;font:11px/1.45 'Space Mono',monospace;letter-spacing:.04em"]],"c":[{"t":["","card.foot",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"showHint","c":["\n",{"e":"p","a":[["style","margin:16px 0 0;font-size:14px;line-height:1.35"]],"c":[{"t":["","hint",""]}]},"\n"]},"\n",{"e":"section","a":[["aria-labelledby","vin-lista"],["style","margin-top:16px"]],"c":["\n",{"e":"h2","a":[["id","vin-lista"],["style","margin:0 0 6px;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":[{"t":["","listLabel",""]}]},"\n",{"e":"div","a":[["style","border-top:1.5px solid #2A1520"]],"c":["\n",{"for":"rows","as":"r","c":["\n",{"e":"div","a":[["key",{"w":"r.key"}],["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"button","a":[["type","button"],["class","row-btn"],["onClick",{"on":"click","w":"r.toggle"}],["aria-expanded",{"w":"r.expanded"}],["aria-controls",{"w":"r.regionId"}],["aria-label",{"w":"r.label"}],["style",{"p":["display:grid;grid-template-columns:20px minmax(0,1fr) 16px;align-items:center;gap:10px;width:100%;min-height:60px;box-sizing:border-box;padding:9px 8px;border:0;background:","r.bg",";color:","r.ink",";text-align:left;cursor:pointer;font:inherit"]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style","display:grid;place-items:center"]],"c":["\n",{"if":"r.showIcon","c":[{"e":"svg","a":[["width","15"],["height","15"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"r.icon"}]],"c":[]}]}]},"\n",{"if":"r.showGlyph","c":[{"e":"span","a":[["class",{"w":"r.markClass"}],["style",{"p":["font-size:","r.markSize",""]}]],"c":[{"t":["","r.mark",""]}]}]},"\n"]},"\n",{"e":"span","a":[["style","min-width:0"]],"c":["\n",{"e":"span","a":[["style","display:flex;flex-wrap:wrap;align-items:baseline;column-gap:6px;font:600 15px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":[{"e":"span","a":[],"c":[{"t":["","r.leading",""]}]},{"e":"span","a":[["style","white-space:nowrap"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:13px;margin-right:6px"]],"c":[{"t":["","r.middle",""]}]},{"t":["","r.trailing",""]}]}]},"\n",{"e":"span","a":[["style","display:block;margin-top:5px;font:10px/1.3 'Space Mono',monospace;letter-spacing:.07em;text-transform:uppercase"]],"c":[{"t":["","r.meta",""]}]},"\n"]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"if":"r.isOpen","c":["\n",{"e":"div","a":[["id",{"w":"r.regionId"}],["class","reading"],["style","padding:16px 4px 8px"]],"c":["\n",{"for":"r.reading.paras","as":"p","c":["\n",{"e":"p","a":[["class","rp"]],"c":[{"t":["","p",""]}]},"\n"]},"\n",{"if":"r.reading.note","c":["\n",{"e":"p","a":[["class","rnote"]],"c":[{"t":["","r.reading.note",""]}]},"\n"]},"\n",{"for":"r.reading.blocks","as":"b","c":["\n",{"e":"div","a":[["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"if":"b.glyph","c":[{"e":"span","a":[["class",{"p":["rh-dot ","b.markClass",""]}],["aria-hidden","true"],["style",{"p":["background:","b.color",""]}]],"c":[{"t":["","b.glyph",""]}]}]},{"e":"span","a":[],"c":[{"t":["","b.title",""]}]}]},"\n",{"e":"p","a":[["class","rp"]],"c":[{"t":["","b.text",""]}]},"\n",{"if":"b.houseTitle","c":["\n",{"e":"p","a":[["class","rp"]],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","b.houseTitle",""]}]},{"t":[" ","b.houseText",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"r.reading.hasAspects","c":["\n",{"e":"div","a":[["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","r.reading.aspectsTitle",""]}]},"\n",{"e":"ul","a":[["class","rlist"]],"c":["\n",{"for":"r.reading.aspects","as":"x","c":["\n",{"e":"li","a":[["key",{"w":"x.key"}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","margin-top:3px"]],"c":[{"e":"path","a":[["d",{"w":"x.icon"}]],"c":[]}]},{"e":"span","a":[],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","x.title",""]}]}," ",{"e":"span","a":[["style","font:11px 'Space Mono',monospace"]],"c":[{"t":["","x.orb",""]}]},{"e":"br","a":[],"c":[]},{"t":["","x.text",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"r.reading.ask","c":["\n",{"e":"div","a":[["class","ask"]],"c":[{"e":"b","a":[],"c":["Para conversar"]},{"t":["","r.reading.ask",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"emptyList","c":["\n",{"e":"p","a":[["style","margin:0;padding:16px 4px;font-size:15px"]],"c":[{"t":["","emptyText",""]}]},"\n"]},"\n"]},"\n",{"if":"showMore","c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"toggleMore"}],["style","display:block;width:100%;min-height:48px;margin-top:10px;border:1.5px solid #2A1520;background:transparent;color:#2A1520;font:600 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":[{"t":["","moreLabel",""]}]},"\n"]},"\n"]},"\n",{"if":"showExtras","c":["\n",{"e":"section","a":[["aria-labelledby","vin-mas"],["style","margin-top:28px;border-top:1.5px solid #2A1520"]],"c":["\n",{"e":"h2","a":[["id","vin-mas"],["style","margin:12px 0 4px;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":["Más del vínculo"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Contactos dobles"]},{"e":"span","a":[["style","font:11px 'Space Mono',monospace"]],"c":[{"t":["","extras.doublesCount",""]}]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":["Cuando dos planetas se tocan en las dos direcciones, el contacto pesa el doble: es de lo que más se nota entre ustedes."]},"\n",{"if":"extras.hasDoubles","c":["\n",{"e":"ul","a":[["class","rlist"],["style","margin-top:10px"]],"c":["\n",{"for":"extras.doubles","as":"d","c":["\n",{"e":"li","a":[["key",{"w":"d.key"}],["style","display:block"]],"c":[{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"d.open"}],["style","display:block;width:100%;padding:0;border:0;background:transparent;color:inherit;text-align:left;cursor:pointer;font:inherit"]],"c":[{"e":"b","a":[["style","display:block;font-weight:600"]],"c":[{"t":["","d.title",""]}]},{"t":["","d.text",""]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"extras.noDoubles","c":[{"e":"p","a":[["class","rp"],["style","margin-top:10px"]],"c":["No hay contactos dobles entre los puntos a la vista."]}]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Sus planetas en tus casas"]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":["En qué áreas de la vida de cada quien «cae» la otra persona."]},"\n",{"for":"extras.overlays","as":"o","c":["\n",{"e":"div","a":[["key",{"w":"o.key"}],["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","o.title",""]}]},"\n",{"if":"o.hasRows","c":["\n",{"e":"ul","a":[["class","rlist"]],"c":["\n",{"for":"o.rows","as":"h","c":["\n",{"e":"li","a":[["key",{"w":"h.key"}],["style","display:block"]],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","h.house",""]}]},{"t":[", ","h.area",": ","h.names",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"o.note","c":[{"e":"p","a":[["class","rp"]],"c":[{"t":["","o.note",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Elementos de cada quien"]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"div","a":[["role","table"],["aria-label","Planetas por elemento"],["style","display:grid;grid-template-columns:72px minmax(0,1fr) minmax(0,1fr);gap:0 10px;font-size:15px"]],"c":["\n",{"e":"span","a":[["role","columnheader"],["style","padding:6px 0;font:11px 'Space Mono',monospace;letter-spacing:.1em"]],"c":[]},"\n",{"e":"span","a":[["role","columnheader"],["style","padding:6px 0;font:11px 'Space Mono',monospace;letter-spacing:.1em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","extras.nameA",""]}]},"\n",{"e":"span","a":[["role","columnheader"],["style","padding:6px 0;font:11px 'Space Mono',monospace;letter-spacing:.1em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","extras.nameB",""]}]},"\n",{"for":"extras.elementRows","as":"e","c":["\n",{"e":"span","a":[["key",{"p":["","e.key","-l"]}],["role","rowheader"],["aria-label",{"w":"e.aria"}],["style","padding:7px 0;border-top:1px solid rgba(42,21,32,.25);font-weight:600"]],"c":[{"t":["","e.label",""]}]},"\n",{"e":"span","a":[["key",{"p":["","e.key","-a"]}],["aria-hidden","true"],["style","padding:7px 0;border-top:1px solid rgba(42,21,32,.25);letter-spacing:.12em"]],"c":[{"t":["","e.a",""]}]},"\n",{"e":"span","a":[["key",{"p":["","e.key","-b"]}],["aria-hidden","true"],["style","padding:7px 0;border-top:1px solid rgba(42,21,32,.25);letter-spacing:.12em"]],"c":[{"t":["","e.b",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["class","rp"],["style","margin-top:12px"]],"c":[{"t":["","extras.elementText",""]}]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Lenguajes del amor"]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":["Venus dice cómo quiere cada quien; Marte, qué le enciende."]},"\n",{"for":"extras.love","as":"l","c":["\n",{"e":"div","a":[["key",{"w":"l.key"}],["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","l.name",""]}]},"\n",{"e":"p","a":[["class","rp"],["style","margin-bottom:6px"]],"c":[{"t":["","l.venus",""]}]},"\n",{"e":"p","a":[["class","rp"]],"c":[{"t":["","l.mars",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Tabla de aspectos"]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 0 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"],["style","margin-left:4px"]],"c":[{"t":["Filas: ","extras.nameA",". Columnas: ","extras.nameB",". Toca un aspecto para leerlo."]}]},"\n",{"if":"extras.hasGrid","c":["\n",{"e":"div","a":[["role","grid"],["aria-label","Tabla de aspectos"],["style","margin-top:10px"]],"c":["\n",{"e":"div","a":[["role","row"],["style",{"p":["display:grid;grid-template-columns:","extras.gridColumns",""]}]],"c":["\n",{"for":"extras.header","as":"c","c":["\n",{"e":"span","a":[["key",{"w":"c.key"}],["role","columnheader"],["aria-label",{"w":"c.aria"}],["class","glyph"],["style","display:grid;place-items:center;height:28px;font-size:15px"]],"c":[{"t":["","c.text",""]}]},"\n"]},"\n"]},"\n",{"for":"extras.grid","as":"g","c":["\n",{"e":"div","a":[["key",{"w":"g.key"}],["role","row"],["style",{"p":["display:grid;grid-template-columns:","extras.gridColumns",""]}]],"c":["\n",{"e":"span","a":[["role","rowheader"],["aria-label",{"w":"g.headAria"}],["class","glyph"],["style","display:grid;place-items:center;height:30px;font-size:15px"]],"c":[{"t":["","g.head",""]}]},"\n",{"for":"g.cells","as":"x","c":["\n",{"e":"span","a":[["key",{"w":"x.key"}],["style","display:contents"]],"c":[{"if":"x.has","c":["\n",{"e":"button","a":[["type","button"],["role","gridcell"],["onClick",{"on":"click","w":"x.open"}],["aria-label",{"w":"x.aria"}],["style",{"p":["display:grid;place-items:center;height:30px;margin:0;padding:0;border:.5px solid rgba(42,21,32,.3);background:","x.bg",";color:#2A1520;font:15px/1 system-ui,sans-serif;cursor:pointer"]}]],"c":[{"t":["","x.text",""]}]},"\n"]},"\n",{"if":"x.none","c":[{"e":"span","a":[["role","gridcell"],["style","display:block;height:30px;box-sizing:border-box;border:.5px solid rgba(42,21,32,.3)"]],"c":[]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"showCompExtras","c":["\n",{"e":"section","a":[["aria-labelledby","vin-mas-c"],["style","margin-top:28px;border-top:1.5px solid #2A1520"]],"c":["\n",{"e":"h2","a":[["id","vin-mas-c"],["style","margin:12px 0 4px;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":["Más de la relación"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Lo que está activo este mes"]},{"e":"span","a":[["style","font:11px 'Space Mono',monospace"]],"c":[{"t":["","compExtras.transitCount",""]}]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":["Los planetas de hoy y de los próximos 30 días tocando la carta compuesta: los temas que se mueven entre ustedes."]},"\n",{"if":"compExtras.hasTransits","c":["\n",{"e":"ul","a":[["class","rlist"],["style","margin-top:10px"]],"c":["\n",{"for":"compExtras.transits","as":"t","c":["\n",{"e":"li","a":[["key",{"w":"t.key"}],["style","display:grid;grid-template-columns:76px minmax(0,1fr);gap:10px"]],"c":[{"e":"span","a":[["style",{"p":["align-self:start;padding:2px 6px;border:1px solid #2A1520;background:","t.bg",";font:11px/1.4 'Space Mono',monospace;text-align:center"]}]],"c":[{"t":["","t.when",""]}]},{"e":"span","a":[],"c":[{"e":"b","a":[["style","display:block;font-weight:600"]],"c":[{"t":["","t.title",""]}]},{"t":["","t.text",""]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"compExtras.noTransits","c":[{"e":"p","a":[["class","rp"],["style","margin-top:10px"]],"c":["Este mes no hay tránsitos exactos sobre la compuesta: un tiempo tranquilo."]}]},"\n"]},"\n"]},"\n",{"if":"compExtras.hasDavison","c":["\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Carta Davison"]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":[{"t":["Otra carta de la relación: la de un momento y un lugar reales, a mitad de camino entre los dos nacimientos. ","compExtras.davison.moment","."]}]},"\n",{"for":"compExtras.davison.paras","as":"p","c":["\n",{"e":"p","a":[["key",{"w":"p.key"}],["class","rp"],["style","margin-top:10px"]],"c":[{"t":["","p.text",""]}]},"\n"]},"\n",{"e":"ul","a":[["class","rlist"],["style","margin-top:6px"]],"c":["\n",{"for":"compExtras.davison.rows","as":"r","c":["\n",{"e":"li","a":[["key",{"w":"r.key"}],["style","display:flex;justify-content:space-between;gap:10px"]],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","r.name",""]}]},{"e":"span","a":[],"c":[{"t":["","r.where",""]}]}]},"\n"]},"\n"]},"\n",{"if":"compExtras.davison.note","c":[{"e":"p","a":[["style","margin:8px 0 0;font-size:14px;line-height:1.35"]],"c":[{"t":["","compExtras.davison.note",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-labelledby","vin-tuyo"],["style","margin-top:28px;border-top:1.5px solid #2A1520"]],"c":["\n",{"e":"h2","a":[["id","vin-tuyo"],["style","margin:12px 0 4px;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":["Lo tuyo"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 10px"]],"c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"mine.shareImage"}],["style","display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 8px;border:1.5px solid #2A1520;background:#2A1520;color:#F3C4B4;font:600 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M8 10V2M5 5l3-3 3 3M3 9v4.5h10V9"]],"c":[]}]},"Compartir imagen"]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"mine.printReport"}],["style","display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 8px;border:1.5px solid #2A1520;background:transparent;color:#2A1520;font:600 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M4 6V2h8v4M4 12H2.5V6.5h11V12H12M4.5 9.5h7V14h-7z"]],"c":[]}]},"Guardar PDF"]},"\n"]},"\n",{"if":"mine.shareNote","c":[{"e":"p","a":[["role","status"],["style","margin:0 0 8px;font-size:13px"]],"c":[{"t":["","mine.shareNote",""]}]}]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Tus personas"]},{"e":"span","a":[["style","font:11px 'Space Mono',monospace"]],"c":[{"t":["","mine.count",""]}]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"div","a":[["style","display:grid;grid-template-columns:1fr 1fr;gap:8px"]],"c":["\n",{"for":"mine.saveButtons","as":"s","c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["key",{"w":"s.key"}],["onClick",{"on":"click","w":"s.save"}],["aria-pressed",{"w":"s.pressed"}],["style","min-height:44px;padding:6px 8px;border:1.5px solid #2A1520;background:transparent;color:#2A1520;font:600 14px/1.2 'Inter Tight',system-ui,sans-serif;cursor:pointer;overflow:hidden;text-overflow:ellipsis"]],"c":[{"t":["","s.label",""]}]},"\n"]},"\n"]},"\n",{"if":"mine.noPeople","c":[{"e":"p","a":[["class","rp"],["style","margin-top:12px"]],"c":["Guarda a las personas con las que te comparas para volver a ellas cuando quieras y ver con quién tienes más afinidad en cada área."]}]},"\n",{"if":"mine.hasPeople","c":["\n",{"e":"ul","a":[["class","rlist"],["style","margin-top:12px"]],"c":["\n",{"for":"mine.people","as":"p","c":["\n",{"e":"li","a":[["key",{"w":"p.key"}],["style","display:block"]],"c":["\n",{"e":"span","a":[["style","display:flex;justify-content:space-between;gap:8px"]],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","p.name",""]}]},{"e":"span","a":[["style","font:11px/1.6 'Space Mono',monospace"]],"c":[{"t":["","p.date",""]}]}]},"\n",{"e":"span","a":[["style","display:flex;flex-wrap:wrap;gap:6px;margin-top:6px"]],"c":["\n",{"if":"p.other","c":[{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"p.load"}],["aria-label",{"w":"p.withAria"}],["style","min-height:34px;padding:0 10px;border:1px solid #2A1520;background:transparent;color:#2A1520;font:500 13px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":[{"t":["","p.withLabel",""]}]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"p.asFirst"}],["aria-label",{"w":"p.firstAria"}],["style","min-height:34px;padding:0 10px;border:1px solid #2A1520;background:transparent;color:#2A1520;font:500 13px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["Poner primero"]},"\n"]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"p.remove"}],["aria-label",{"w":"p.removeAria"}],["style","min-height:34px;padding:0 10px;border:1px solid rgba(42,21,32,.5);background:transparent;color:#2A1520;font:500 13px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["Quitar"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"mine.hasRanked","c":["\n",{"e":"div","a":[["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","mine.rankTitle",""]}]},"\n",{"e":"div","a":[["role","group"],["aria-label","Área para comparar"],["style","display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"]],"c":["\n",{"for":"mine.areaChips","as":"c","c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["key",{"w":"c.key"}],["onClick",{"on":"click","w":"c.pick"}],["aria-pressed",{"w":"c.pressed"}],["style",{"p":["min-height:32px;padding:0 10px;border:1px solid #2A1520;background:","c.bg",";color:","c.ink",";font:500 13px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]}]],"c":[{"t":["","c.label",""]}]},"\n"]},"\n"]},"\n",{"for":"mine.ranked","as":"r","c":["\n",{"e":"button","a":[["type","button"],["class","row-btn"],["key",{"w":"r.key"}],["onClick",{"on":"click","w":"r.load"}],["aria-label",{"w":"r.aria"}],["aria-expanded","false"],["style","display:grid;grid-template-columns:minmax(0,1fr) 90px 44px;align-items:center;gap:10px;width:100%;min-height:44px;box-sizing:border-box;padding:4px 4px;border:0;border-top:1px solid rgba(42,21,32,.25);background:transparent;color:#2A1520;text-align:left;cursor:pointer;font:inherit"]],"c":["\n",{"e":"span","a":[["style","min-width:0"]],"c":[{"e":"b","a":[["style","display:block;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","r.name",""]}]},{"e":"span","a":[["style","font-size:13px"]],"c":[{"t":["","r.top",""]}]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","position:relative;display:block;height:6px;box-sizing:border-box;border:1px solid currentColor"]],"c":[{"e":"span","a":[["class","bar"],["style",{"p":["position:absolute;left:0;top:0;bottom:0;width:","r.width",";background:currentColor"]}]],"c":[]}]},"\n",{"e":"span","a":[["style","text-align:right;font:600 15px/1 'Inter Tight',system-ui,sans-serif;font-variant-numeric:tabular-nums"]],"c":[{"t":["","r.pctText",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Tus notas"]},{"if":"mine.hasNote","c":[{"e":"span","a":[["aria-label","Hay notas"],["style","width:8px;height:8px;border-radius:50%;background:#2A1520"]],"c":[]}]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"label","a":[["class","lbl"],["for","vin-notas"],["style","margin-bottom:6px"]],"c":[{"t":["","mine.noteLabel",""]}]},"\n",{"e":"textarea","a":[["id","vin-notas"],["value",{"w":"mine.note"}],["onChange",{"on":"change","w":"mine.setNote"}],["rows","5"],["placeholder","Lo que quieras recordar de este vínculo: fechas, conversaciones, lo que notaste en una lectura…"],["style","display:block;width:100%;box-sizing:border-box;padding:10px;border:1.5px solid #2A1520;border-radius:0;background:transparent;color:#2A1520;font:16px/1.45 'Inter Tight',system-ui,sans-serif;resize:vertical"]],"c":[""]},"\n",{"e":"p","a":[["style","margin:6px 0 0;font-size:13px;line-height:1.35"]],"c":["Se guardan solo en este navegador."]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]}]},{"w":1280,"h":900,"mobile":false,"css":":host{all:initial;display:block;-webkit-font-smoothing:antialiased}\n.ab-root{background:none!important}.ab-root>.grain{display:none!important}\n:host{margin:0;background:#F3C4B4}\na{color:#2A1520}\n.grain{position:absolute;inset:0;pointer-events:none;background-image:url(img/grain.svg);mix-blend-mode:overlay;opacity:.55}\n.glyph{font-family:'Noto Sans Symbols','Apple Symbols','Segoe UI Symbol',sans-serif;font-variant-emoji:text;font-weight:700;line-height:1;font-style:normal}\n.chip{transition:background-color .2s,color .2s}\n.chip:hover:not(:disabled):not([aria-pressed='true']){background-color:rgba(42,21,32,.1)}\n.v-sum{list-style:none;transition:background-color .2s}\n.v-sum::-webkit-details-marker{display:none}\n.v-sum:hover{background-color:rgba(42,21,32,.08)}\n.chev{transition:transform .25s cubic-bezier(.2,.8,.2,1)}\ndetails[open] .chev,[aria-expanded='true'] .chev{transform:rotate(180deg)}\n.field{display:block;width:100%;height:40px;box-sizing:border-box;padding:0 1px;border:0;border-bottom:1.5px solid #2A1520;border-radius:0;background:transparent;color:#2A1520;font:16px 'Inter Tight',system-ui,sans-serif}\n.field:disabled{opacity:.45}\n.lbl{display:block;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase}\n.chip:disabled{cursor:default;opacity:.5}\n:focus-visible{outline:2px solid #2A1520;outline-offset:2px}\n.dark-focus:focus-visible{outline:2px solid #F2DC8F;outline-offset:1px}\n.tile{transition:transform .15s cubic-bezier(.2,.8,.2,1),box-shadow .15s cubic-bezier(.2,.8,.2,1)}\n.tile:active{transform:translate(3px,3px)!important;box-shadow:none!important}\n.mk{transition:left .45s cubic-bezier(.2,.8,.2,1),top .45s cubic-bezier(.2,.8,.2,1),opacity .2s}\n.mk:hover .dot{outline:2px solid #F8E6EE;outline-offset:2px}\n.row-btn{transition:background-color .2s,color .2s}\n.row-btn[aria-expanded='false']:hover{background-color:rgba(42,21,32,.08)}\n.bar{transition:width .5s cubic-bezier(.2,.8,.2,1)}\n.reading{animation:rd .24s cubic-bezier(.2,.8,.2,1)}\n@keyframes rd{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}\n.rp{margin:0 0 12px;font-size:16px;line-height:1.5}\n.rnote{margin:0 0 4px;padding-left:12px;border-left:2px solid #2A1520;font-size:15px;line-height:1.45}\n.rblock{margin:16px 0 0;padding-top:14px;border-top:1px dashed rgba(42,21,32,.5)}\n.rh{display:flex;align-items:center;gap:9px;margin:0 0 8px;font:600 15px/1.3 'Inter Tight',system-ui,sans-serif}\n.rh-dot{display:grid;place-items:center;flex:none;width:24px;height:24px;box-sizing:border-box;border:1.5px solid #2A1520;border-radius:50%;font-size:13px}\n.rlist{list-style:none;margin:0 0 8px;padding:0}\n.rlist li{display:grid;grid-template-columns:16px minmax(0,1fr);gap:9px;padding:9px 0;border-top:1px solid rgba(42,21,32,.25);font-size:15px;line-height:1.4}\n.ask{margin:16px 0 8px;padding:12px 14px;border:1.5px solid #2A1520;font-size:16px;font-weight:500;line-height:1.4}\n.ask b{display:block;margin-bottom:4px;font:400 10px/1.4 'Space Mono',monospace;letter-spacing:.16em;text-transform:uppercase}\n.abbr{font-family:'Inter Tight',system-ui,sans-serif;font-weight:700;line-height:1;letter-spacing:-.02em;font-style:normal}\n.rh-dot.abbr{font-size:8.5px}\n.v-check:hover>span:first-child{background-color:rgba(42,21,32,.16)}\n.v-check[aria-checked=\"true\"]:hover>span:first-child{background-color:#2A1520;filter:brightness(1.4)}\n.v-link{min-height:32px;padding:0 2px;border:0;background:transparent;color:#2A1520;font:11px/1.25 'Space Mono',monospace;text-decoration:underline;text-underline-offset:2px;cursor:pointer}\n.v-link:hover{text-decoration-thickness:2px}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}\n}\n.city{position:relative}\n.city-input{padding-right:28px;text-overflow:ellipsis}\n.city-input::placeholder{color:#2A1520;opacity:.5}\n.city-icon{position:absolute;right:4px;bottom:13px;pointer-events:none;color:#2A1520}\n.city-pop{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:30;background:#F8E6EE;color:#2A1520;border:1.5px solid #2A1520;box-shadow:3px 3px 0 #2A1520}\n.city-pop.up{top:auto;bottom:46px}\n.city-list{list-style:none;margin:0;padding:2px 0}\n.city-opt{display:flex;align-items:center;min-height:40px;padding:0 12px;font:15px/1.25 'Inter Tight',system-ui,sans-serif;cursor:pointer}\n.city-opt:hover{background:rgba(42,21,32,.1)}\n.city-opt[aria-selected=\"true\"]{background:#2A1520;color:#F8E6EE}\n.city-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.city-text b{font-weight:700}\n.city-country{opacity:.72}\n.city-note{margin:0;padding:9px 12px 10px;border-top:1px dashed rgba(42,21,32,.5);font-size:13px;line-height:1.3}\n","tpl":[{"e":"div","a":[["class","ab-root"],["style","position:relative;width:1280px;overflow:clip;display:grid;grid-template-rows:112px auto;box-sizing:border-box;padding-bottom:44px;background:#F3C4B4;color:#2A1520;font-family:'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"div","a":[["class","grain"]],"c":[]},"\n",{"e":"div","a":[["style","position:relative;display:flex;align-items:center;justify-content:space-between;gap:24px;margin:0 28px;border-bottom:1.5px solid #2A1520"]],"c":["\n",{"e":"div","a":[["style","min-width:0"]],"c":["\n",{"e":"h1","a":[["style","margin:0;padding:0 .08em .1em 0;font-size:52px;line-height:1.1;font-weight:400;letter-spacing:-.045em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"]],"c":[{"t":["","title",""]}]},"\n",{"e":"p","a":[["style","margin:8px 0 0;font:11px/1.25 'Space Mono',monospace;letter-spacing:.16em;text-transform:uppercase"]],"c":[{"t":["","subtitle",""]}]},"\n"]},"\n",{"e":"div","a":[["style","display:flex;flex:none;gap:6px"]],"c":["\n",{"e":"div","a":[["role","group"],["aria-label","Tipo de carta"],["style","display:flex"]],"c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"selectSin"}],["aria-pressed",{"w":"sinPressed"}],["style",{"p":["min-height:38px;padding:0 14px;border:1.5px solid #2A1520;background:","sinBg",";color:","sinInk",";font:11px/1.25 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase;cursor:pointer"]}]],"c":["Sinastría"]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"selectComp"}],["aria-pressed",{"w":"compPressed"}],["style",{"p":["min-height:38px;padding:0 14px;border:1.5px solid #2A1520;border-left:0;background:","compBg",";color:","compInk",";font:11px/1.25 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase;cursor:pointer"]}]],"c":["Compuesta"]},"\n"]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"swap"}],["disabled",{"w":"swapDisabled"}],["aria-pressed",{"w":"swapPressed"}],["style",{"p":["display:inline-flex;align-items:center;gap:8px;min-height:38px;padding:0 14px;border:1.5px solid #2A1520;background:","swapBg",";color:","swapInk",";font:11px/1.25 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase;cursor:pointer"]}]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","18"],["height","18"],["viewBox","0 0 22 22"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 7h15m-4-4 4 4-4 4m4 4h-15m4-4-4 4 4 4"]],"c":[]}]},"\nCambiar quién va dentro\n"]},"\n"]},"\n"]},"\n",{"e":"main","a":[["style","position:relative;display:grid;grid-template-columns:120px 600px minmax(0,1fr);column-gap:30px;align-items:start;padding:24px 28px 0 10px;box-sizing:border-box;min-height:0"]],"c":["\n",{"e":"div","a":[["aria-hidden","true"],["style","position:sticky;top:20px;display:flex;align-items:center;justify-content:center;height:600px"]],"c":["\n",{"e":"span","a":[["style","writing-mode:vertical-rl;transform:rotate(180deg) scaleX(.78);font-family:'Big Shoulders Display',sans-serif;font-size:172px;font-weight:900;line-height:.78;letter-spacing:-.035em;color:#4B2D42;white-space:nowrap"]],"c":["VÍNCULOS"]},"\n"]},"\n",{"e":"div","a":[["style","position:sticky;top:20px;display:flex;flex-direction:column;align-items:center;gap:18px"]],"c":["\n",{"e":"section","a":[["aria-label",{"w":"wheelLabel"}],["style","position:relative;width:600px;height:600px;isolation:isolate;background:#4B2D42;border-radius:50%"]],"c":["\n",{"e":"div","a":[["aria-hidden","true"],["style",{"p":["position:absolute;inset:0;pointer-events:none;transform:rotate(","ringRotation","deg);transition:transform .5s cubic-bezier(.2,.8,.2,1)"]}]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","600"],["height","600"],["viewBox","0 0 330 330"],["style","position:absolute;inset:0"]],"c":["\n",{"e":"path","a":[["d",{"w":"ringFuegoD"}],["fill","#E5937F"],["stroke","#4B2D42"],["stroke-width",".6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"ringTierraD"}],["fill","#C2D1A9"],["stroke","#4B2D42"],["stroke-width",".6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"ringAireD"}],["fill","#F2DC8F"],["stroke","#4B2D42"],["stroke-width",".6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"ringAguaD"}],["fill","#A9C8D8"],["stroke","#4B2D42"],["stroke-width",".6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"ticksD"}],["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".4"],["stroke-width",".55"]],"c":[]},"\n"]},"\n",{"for":"signs","as":"s","c":["\n",{"e":"span","a":[["class","glyph"],["style",{"p":["position:absolute;left:","s.x","%;top:","s.y","%;transform:translate(-50%,-50%) rotate(","ringCounter","deg);transition:transform .5s cubic-bezier(.2,.8,.2,1);color:#2A1520;font-size:22px"]}]],"c":[{"t":["","s.glyph",""]}]},"\n"]},"\n"]},"\n",{"e":"svg","a":[["aria-hidden","true"],["width","600"],["height","600"],["viewBox","0 0 330 330"],["style","position:absolute;inset:0;pointer-events:none"],["fill","none"]],"c":["\n",{"e":"circle","a":[["cx","165"],["cy","165"],["r",{"w":"guideR"}],["stroke","#F8E6EE"],["stroke-opacity",".24"],["stroke-width",".5"]],"c":[]},"\n",{"e":"circle","a":[["cx","165"],["cy","165"],["r",{"w":"hubR"}],["stroke","#F8E6EE"],["stroke-opacity",".3"],["stroke-width",".5"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"cuspsD"}],["stroke","#F8E6EE"],["stroke-width",".45"],["stroke-opacity",".17"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"axesD"}],["stroke","#F8E6EE"],["stroke-width",".8"],["stroke-opacity",".5"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"leadersD"}],["stroke","#F8E6EE"],["stroke-opacity",".5"],["stroke-width",".45"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.opposition.base"}],["stroke","#E5937F"],["stroke-width",{"w":"lineBase.width"}],["stroke-linecap","round"],["opacity",{"w":"lineBase.opacity"}]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.square.base"}],["stroke","#E5937F"],["stroke-width",{"w":"lineBase.width"}],["stroke-dasharray","5 4"],["stroke-linecap","round"],["opacity",{"w":"lineBase.opacity"}]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.trine.base"}],["stroke","#A9C8D8"],["stroke-width",{"w":"lineBase.width"}],["stroke-linecap","round"],["opacity",{"w":"lineBase.opacity"}]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.sextile.base"}],["stroke","#C2D1A9"],["stroke-width",{"w":"lineBase.width"}],["stroke-dasharray","3 3"],["stroke-linecap","round"],["opacity",{"w":"lineBase.opacity"}]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.opposition.bold"}],["stroke","#E5937F"],["stroke-width",{"w":"lineBold.width"}],["stroke-linecap","round"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.square.bold"}],["stroke","#E5937F"],["stroke-width",{"w":"lineBold.width"}],["stroke-dasharray","5 4"],["stroke-linecap","round"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.trine.bold"}],["stroke","#A9C8D8"],["stroke-width",{"w":"lineBold.width"}],["stroke-linecap","round"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"lineD.sextile.bold"}],["stroke","#C2D1A9"],["stroke-width",{"w":"lineBold.width"}],["stroke-dasharray","3 3"],["stroke-linecap","round"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"dots.aOn"}],["fill","#F8E6EE"],["opacity",".95"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"dots.aDim"}],["fill","#F8E6EE"],["opacity",".35"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"dots.bOn"}],["fill","#F2DC8F"],["opacity",".95"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"dots.bDim"}],["fill","#F2DC8F"],["opacity",".35"]],"c":[]},"\n"]},"\n",{"for":"houseNumbers","as":"house","c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","house.x","%;top:","house.y","%;transform:translate(-50%,-50%);pointer-events:none;color:#F8E6EE;opacity:.62;font:12px/1 'Space Mono',monospace"]}]],"c":[{"t":["","house.label",""]}]},"\n"]},"\n",{"for":"axisLabels","as":"axis","c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","axis.x","%;top:","axis.y","%;transform:translate(-50%,-50%);pointer-events:none;color:#F8E6EE;font:11px/1 'Space Mono',monospace;letter-spacing:.08em"]}]],"c":[{"t":["","axis.label",""]}]},"\n"]},"\n",{"for":"markers","as":"m","c":["\n",{"e":"button","a":[["type","button"],["class","mk dark-focus"],["key",{"w":"m.key"}],["onClick",{"on":"click","w":"m.pick"}],["aria-label",{"w":"m.label"}],["aria-pressed",{"w":"m.pressed"}],["style",{"p":["position:absolute;left:","m.x","%;top:","m.y","%;z-index:","m.z",";display:grid;place-items:center;width:","m.hit","px;height:","m.hit","px;margin:","m.half","px 0 0 ","m.half","px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;opacity:","m.opacity",""]}]],"c":["\n",{"e":"span","a":[["class","dot"],["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;width:","m.size","px;height:","m.size","px;border-radius:50%;background:","m.bg",";color:","m.ink",";box-shadow:","m.ring",";transition:box-shadow .2s"]}]],"c":[{"e":"span","a":[["class",{"w":"m.markClass"}],["style",{"p":["font-size:","m.font","px"]}]],"c":[{"t":["","m.glyph",""]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"showLegend","c":["\n",{"e":"div","a":[["style","display:flex;justify-content:center;gap:28px;font:11px/1 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase"]],"c":["\n",{"for":"legend","as":"person","c":["\n",{"e":"span","a":[["style","display:flex;align-items:center;gap:8px"]],"c":[{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:block;width:12px;height:12px;box-sizing:border-box;border:1.5px solid #2A1520;border-radius:50%;background:","person.color",""]}]],"c":[]},{"t":["","person.labelFull",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"aside","a":[["aria-label","Lectura del vínculo"],["style","min-width:0"]],"c":["\n",{"e":"section","a":[["aria-label","Datos de nacimiento"],["style","margin-bottom:20px;border-top:1.5px solid #2A1520"]],"c":["\n",{"for":"people","as":"person","c":["\n",{"e":"details","a":[["style","border-bottom:1.5px solid #2A1520"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:52px;padding:0 2px;cursor:pointer"]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["flex:none;width:12px;height:12px;box-sizing:border-box;border:1.5px solid #2A1520;border-radius:50%;background:","person.color",""]}]],"c":[]},"\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:16px;font-weight:600"]],"c":[{"t":["","person.heading",""]}]},"\n",{"e":"span","a":[["style","flex:none;margin-left:auto;font:11px 'Space Mono',monospace;letter-spacing:.06em"]],"c":[{"t":["","person.summary",""]}]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","flex:none"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;gap:14px;padding:4px 2px 18px"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Nombre"]},"\n",{"e":"input","a":[["type","text"],["class","field"],["value",{"w":"person.name"}],["onChange",{"on":"change","w":"person.setName"}],["autocomplete","off"]],"c":[]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:14px"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Fecha"]},"\n",{"e":"input","a":[["type","date"],["class","field"],["value",{"w":"person.dateStr"}],["onChange",{"on":"change","w":"person.setDate"}],["aria-invalid",{"w":"person.dateInvalid"}],["aria-describedby",{"w":"person.dateNoticeId"}]],"c":[]},"\n"]},"\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Hora"]},"\n",{"e":"input","a":[["type","time"],["class","field"],["value",{"w":"person.timeStr"}],["onChange",{"on":"change","w":"person.setTime"}],["disabled",{"w":"person.noTime"}],["aria-invalid",{"w":"person.timeInvalid"}],["aria-describedby",{"p":["","person.timeNoticeId"," ","person.timeNoteId",""]}]],"c":[]},"\n"]},"\n"]},"\n",{"e":"p","a":[["id",{"w":"person.dateNoticeId"}],["aria-live","polite"],["style",{"p":["display:","person.dateNotice.display",";margin:-6px 0 0;font-size:14px;font-weight:600;line-height:1.2"]}]],"c":[{"t":["","person.dateNotice.text",""]}]},"\n",{"e":"p","a":[["id",{"w":"person.timeNoticeId"}],["aria-live","polite"],["style",{"p":["display:","person.timeNotice.display",";margin:-6px 0 0;font-size:14px;font-weight:600;line-height:1.2"]}]],"c":[{"t":["","person.timeNotice.text",""]}]},"\n",{"e":"div","a":[["class","city"]],"c":["\n",{"e":"label","a":[],"c":["\n",{"e":"span","a":[["class","lbl"]],"c":["Ciudad"]},"\n",{"e":"input","a":[["type","text"],["class","field city-input"],["id",{"w":"person.city.id"}],["value",{"w":"person.city.value"}],["placeholder",{"w":"person.city.placeholder"}],["role","combobox"],["aria-autocomplete","list"],["aria-expanded",{"w":"person.city.expanded"}],["aria-controls",{"w":"person.city.listId"}],["aria-activedescendant",{"w":"person.city.activeId"}],["autocomplete","off"],["autocapitalize","words"],["spellcheck","false"],["enterkeyhint","done"],["onFocus",{"on":"focus","w":"person.city.focus"}],["onBlur",{"on":"blur","w":"person.city.blur"}],["onInput",{"on":"input","w":"person.city.type"}],["onKeyDown",{"on":"keydown","w":"person.city.keys"}]],"c":[]},"\n"]},"\n",{"e":"svg","a":[["class","city-icon"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"]],"c":[{"e":"circle","a":[["cx","6"],["cy","6"],["r","4.2"]],"c":[]},{"e":"path","a":[["d","M9.2 9.2l3.3 3.3"]],"c":[]}]},"\n",{"if":"person.city.open","c":["\n",{"e":"div","a":[["class",{"w":"person.city.popClass"}],["onMouseDown",{"on":"mousedown","w":"person.city.hold"}]],"c":["\n",{"if":"person.city.hasOptions","c":["\n",{"e":"ul","a":[["class","city-list"],["role","listbox"],["id",{"w":"person.city.listId"}],["aria-label","Ciudades que coinciden"]],"c":["\n",{"for":"person.city.options","as":"o","c":["\n",{"e":"li","a":[["class","city-opt"],["role","option"],["id",{"w":"o.id"}],["aria-selected",{"w":"o.selected"}],["onClick",{"on":"click","w":"o.pick"}]],"c":[{"e":"span","a":[["class","city-text"]],"c":[{"t":["","o.before",""]},{"e":"b","a":[],"c":[{"t":["","o.match",""]}]},{"t":["","o.after",""]},{"e":"span","a":[["class","city-country"]],"c":[{"t":["","o.country",""]}]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"person.city.more","c":[{"e":"p","a":[["class","city-note"]],"c":[{"t":["","person.city.more",""]}]}]},"\n",{"if":"person.city.empty","c":[{"e":"p","a":[["class","city-note"],["role","status"]],"c":["No está en la lista todavía. Elige la ciudad más cercana."]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"person.toggleTime"}],["aria-pressed",{"w":"person.timePressed"}],["style","display:flex;align-items:center;align-self:flex-start;gap:10px;min-height:44px;padding:0;border:0;background:transparent;color:#2A1520;font:500 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;width:20px;height:20px;box-sizing:border-box;border:1.5px solid #2A1520;background:","person.timeMark",";color:#F3C4B4"]}]],"c":["\n",{"e":"svg","a":[["width","14"],["height","14"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["opacity:","person.timeCheck",""]}]],"c":[{"e":"path","a":[["d","M2.4 6l2.2 2.2 4.8-4.8"]],"c":[]}]},"\n"]},"\nNo sé la hora\n"]},"\n",{"e":"p","a":[["id",{"w":"person.timeNoteId"}],["style",{"p":["display:","person.timeNoteDisplay",";margin:-8px 0 0;font-size:14px;line-height:1.25"]}]],"c":["Sin hora exacta no hay casas ni Ascendente, y la Luna puede variar unos grados."]},"\n"]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1.5px solid #2A1520"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:52px;padding:0 2px;cursor:pointer"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["style","flex:none"]],"c":[{"e":"circle","a":[["cx","6"],["cy","6"],["r","5.25"],["stroke","#2A1520"],["stroke-width","1.5"]],"c":[]},{"e":"circle","a":[["cx","6"],["cy","6"],["r","1.7"],["fill","#2A1520"]],"c":[]}]},"\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:16px;font-weight:600"]],"c":["Puntos de la carta"]},"\n",{"e":"span","a":[["style","flex:none;margin-left:auto;font:11px 'Space Mono',monospace;letter-spacing:.06em"]],"c":[{"t":["","pointsPanel.count",""]}]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","flex:none"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"e":"div","a":[["style","padding:0 2px 16px"]],"c":["\n",{"for":"pointsPanel.groups","as":"g","c":["\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"g.name"}],["key",{"w":"g.key"}],["style","padding:4px 0 8px;border-top:1px solid rgba(42,21,32,.3)"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:center;justify-content:space-between;gap:10px"]],"c":["\n",{"e":"h3","a":[["class","lbl"],["style","margin:0"]],"c":[{"t":["","g.name",""]}]},"\n",{"e":"button","a":[["type","button"],["class","v-link"],["onClick",{"on":"click","w":"g.toggle"}],["aria-label",{"w":"g.toggleAria"}]],"c":[{"t":["","g.toggleLabel",""]}]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:10px"]],"c":["\n",{"for":"g.items","as":"it","c":["\n",{"e":"button","a":[["type","button"],["role","checkbox"],["class","v-check"],["key",{"w":"it.key"}],["onClick",{"on":"click","w":"it.pick"}],["aria-checked",{"w":"it.checked"}],["style",{"p":["display:flex;align-items:center;gap:8px;min-width:0;min-height:36px;padding:0;border:0;background:transparent;color:#2A1520;font:500 15px 'Inter Tight',system-ui,sans-serif;text-align:left;cursor:pointer;opacity:","it.dim",""]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;flex:none;width:18px;height:18px;box-sizing:border-box;border:1.5px solid #2A1520;background:","it.box",";color:#F3C4B4"]}]],"c":[{"e":"svg","a":[["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.8"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["opacity:","it.check",""]}]],"c":[{"e":"path","a":[["d","M2.4 6l2.2 2.2 4.8-4.8"]],"c":[]}]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","display:grid;place-items:center;flex:none;width:20px;height:20px;border-radius:50%;background:#2A1520;color:#F8E6EE"]],"c":[{"e":"span","a":[["class",{"w":"it.markClass"}],["style",{"p":["font-size:","it.markSize",""]}]],"c":[{"t":["","it.mark",""]}]}]},"\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","it.name",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["style","display:grid;gap:8px;padding-top:12px;border-top:1.5px solid #2A1520"]],"c":["\n",{"for":"pointsPanel.options","as":"o","c":["\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"o.label"}],["key",{"w":"o.key"}],["style","display:grid;grid-template-columns:70px minmax(0,1fr) minmax(0,1fr);align-items:center"]],"c":["\n",{"e":"span","a":[["style","font-size:15px;font-weight:600"]],"c":[{"t":["","o.label",""]}]},"\n",{"for":"o.choices","as":"c","c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["key",{"w":"c.key"}],["onClick",{"on":"click","w":"c.pick"}],["aria-pressed",{"w":"c.pressed"}],["style",{"p":["min-height:36px;padding:0 4px;border:1.5px solid #2A1520;border-left-width:","c.edge",";background:","c.bg",";color:","c.fg",";font:10px/1.2 'Space Mono',monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","c.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:4px 0 0;font-size:14px;line-height:1.35"]],"c":[{"t":["","pointsPanel.note",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-labelledby","vin-d-afinidad"],["style","margin-bottom:22px"]],"c":["\n",{"e":"h2","a":[["id","vin-d-afinidad"],["style","margin:0;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":[{"t":["","affinity.title",""]}]},"\n",{"e":"p","a":[["style","margin:6px 0 10px;font-size:17px;line-height:1.3;font-weight:500"]],"c":[{"t":["","affinity.lead",""]}]},"\n",{"e":"div","a":[["style","border-top:1.5px solid #2A1520"]],"c":["\n",{"for":"affinity.rows","as":"r","c":["\n",{"e":"div","a":[["key",{"w":"r.key"}],["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"button","a":[["type","button"],["class","row-btn"],["onClick",{"on":"click","w":"r.toggle"}],["aria-expanded",{"w":"r.expanded"}],["aria-controls",{"w":"r.regionId"}],["aria-label",{"w":"r.aria"}],["style",{"p":["display:grid;grid-template-columns:118px minmax(0,1fr) 44px 14px;align-items:center;gap:12px;width:100%;min-height:38px;box-sizing:border-box;padding:4px 8px;border:0;background:","r.bg",";color:","r.ink",";text-align:left;cursor:pointer;font:inherit"]}]],"c":["\n",{"e":"span","a":[["style","min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:500 15px/1.2 'Inter Tight',system-ui,sans-serif"]],"c":[{"t":["","r.label",""]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","position:relative;display:block;height:6px;box-sizing:border-box;border:1px solid currentColor"]],"c":[{"e":"span","a":[["class","bar"],["style",{"p":["position:absolute;left:0;top:0;bottom:0;width:","r.width",";background:currentColor"]}]],"c":[]}]},"\n",{"e":"span","a":[["style","text-align:right;white-space:nowrap;font:600 15px/1 'Inter Tight',system-ui,sans-serif;font-variant-numeric:tabular-nums"]],"c":[{"t":["","r.pctText",""]}]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"if":"r.isOpen","c":["\n",{"e":"div","a":[["id",{"w":"r.regionId"}],["class","reading"],["style","padding:14px 6px 10px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":[{"t":["","r.reading.about",""]}]},"\n",{"e":"p","a":[["class","rp"],["style","margin-top:12px"]],"c":[{"t":["","r.reading.text",""]}]},"\n",{"if":"r.reading.showPlus","c":["\n",{"e":"div","a":[["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","r.reading.plusTitle",""]}]},"\n",{"e":"ul","a":[["class","rlist"]],"c":["\n",{"for":"r.reading.plus","as":"x","c":["\n",{"e":"li","a":[["key",{"w":"x.key"}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.8"],["stroke-linecap","round"],["style","margin-top:3px"]],"c":[{"e":"path","a":[["d",{"w":"x.icon"}]],"c":[]}]},{"e":"span","a":[],"c":[{"t":["","x.text",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"r.reading.showMinus","c":["\n",{"e":"div","a":[["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","r.reading.minusTitle",""]}]},"\n",{"e":"ul","a":[["class","rlist"]],"c":["\n",{"for":"r.reading.minus","as":"x","c":["\n",{"e":"li","a":[["key",{"w":"x.key"}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.8"],["stroke-linecap","round"],["style","margin-top:3px"]],"c":[{"e":"path","a":[["d",{"w":"x.icon"}]],"c":[]}]},{"e":"span","a":[],"c":[{"t":["","x.text",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"r.reading.ask","c":["\n",{"e":"div","a":[["class","ask"]],"c":[{"e":"b","a":[],"c":["Para conversar"]},{"t":["","r.reading.ask",""]}]},"\n"]},"\n",{"if":"r.reading.foot","c":["\n",{"e":"p","a":[["style","margin:12px 0 4px;font:11px/1.45 'Space Mono',monospace;letter-spacing:.04em"]],"c":[{"t":["","r.reading.foot",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:8px 0 0;font-size:14px;line-height:1.35"]],"c":[{"t":["","affinity.note",""]}]},"\n"]},"\n",{"e":"div","a":[["role","group"],["aria-label",{"w":"scoresLabel"}],["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;padding:0 3px 3px 0"]],"c":["\n",{"for":"tiles","as":"t","c":["\n",{"e":"button","a":[["type","button"],["class","tile"],["key",{"w":"t.key"}],["onClick",{"on":"click","w":"t.pick"}],["aria-pressed",{"w":"t.pressed"}],["aria-label",{"w":"t.aria"}],["style",{"p":["display:flex;flex-direction:column;justify-content:space-between;height:96px;box-sizing:border-box;padding:11px 11px 9px;border:1.5px solid #2A1520;background:","t.bg",";color:","t.ink",";box-shadow:","t.shadow",";transform:","t.shift",";text-align:left;cursor:pointer;font:inherit"]}]],"c":["\n",{"e":"span","a":[["style","display:flex;align-items:center;justify-content:space-between;gap:4px;width:100%"]],"c":[{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace;letter-spacing:.12em;text-transform:uppercase"]],"c":[{"t":["","t.label",""]}]},{"e":"svg","a":[["aria-hidden","true"],["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","flex:none"]],"c":[{"e":"path","a":[["d",{"w":"t.icon"}]],"c":[]}]}]},"\n",{"e":"span","a":[["style","font:900 58px/.8 'Big Shoulders Display',sans-serif"]],"c":[{"t":["","t.num",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"showCard","c":["\n",{"e":"section","a":[["aria-live","polite"],["style",{"p":["margin-top:20px;padding:16px 18px 6px;border:1.5px solid #2A1520;background:","card.bg",";color:","card.ink",""]}]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:center;justify-content:space-between;gap:10px"]],"c":["\n",{"e":"span","a":[["style","font:11px/1 'Space Mono',monospace;letter-spacing:.16em;text-transform:uppercase"]],"c":[{"t":["","card.kicker",""]}]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"card.close"}],["aria-label","Quitar la selección"],["style","display:grid;place-items:center;width:36px;height:36px;margin:-8px -10px -8px 0;padding:0;border:0;background:transparent;color:inherit;cursor:pointer"]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"]],"c":[{"e":"path","a":[["d","M2.5 2.5l7 7M9.5 2.5l-7 7"]],"c":[]}]}]},"\n"]},"\n",{"e":"h2","a":[["style","margin:8px 0 10px;font-size:28px;line-height:1.05;font-weight:400;letter-spacing:-.035em"]],"c":[{"t":["","card.title",""]}]},"\n",{"for":"card.paras","as":"p","c":["\n",{"e":"p","a":[["class","rp"]],"c":[{"t":["","p",""]}]},"\n"]},"\n",{"if":"card.showHouse","c":["\n",{"e":"p","a":[["class","rp"]],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","card.houseTitle",""]}]},{"t":[" ","card.houseText",""]}]},"\n"]},"\n",{"if":"card.showFoot","c":["\n",{"e":"p","a":[["style","margin:0 0 10px;font:11px/1.45 'Space Mono',monospace;letter-spacing:.04em"]],"c":[{"t":["","card.foot",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"showHint","c":["\n",{"e":"p","a":[["style","margin:18px 0 0;font-size:15px;line-height:1.35"]],"c":[{"t":["","hint",""]}]},"\n"]},"\n",{"e":"section","a":[["aria-labelledby","vin-d-lista"],["style","margin-top:18px"]],"c":["\n",{"e":"h2","a":[["id","vin-d-lista"],["style","margin:0 0 6px;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":[{"t":["","listLabel",""]}]},"\n",{"e":"div","a":[["style","border-top:1.5px solid #2A1520"]],"c":["\n",{"for":"rows","as":"r","c":["\n",{"e":"div","a":[["key",{"w":"r.key"}],["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"button","a":[["type","button"],["class","row-btn"],["onClick",{"on":"click","w":"r.toggle"}],["aria-expanded",{"w":"r.expanded"}],["aria-controls",{"w":"r.regionId"}],["aria-label",{"w":"r.label"}],["style",{"p":["display:grid;grid-template-columns:20px minmax(0,1fr) 16px;align-items:center;gap:12px;width:100%;min-height:54px;box-sizing:border-box;padding:8px 10px;border:0;background:","r.bg",";color:","r.ink",";text-align:left;cursor:pointer;font:inherit"]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style","display:grid;place-items:center"]],"c":["\n",{"if":"r.showIcon","c":[{"e":"svg","a":[["width","15"],["height","15"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"r.icon"}]],"c":[]}]}]},"\n",{"if":"r.showGlyph","c":[{"e":"span","a":[["class",{"w":"r.markClass"}],["style",{"p":["font-size:","r.markSize",""]}]],"c":[{"t":["","r.mark",""]}]}]},"\n"]},"\n",{"e":"span","a":[["style","min-width:0"]],"c":["\n",{"e":"span","a":[["style","display:flex;flex-wrap:wrap;align-items:baseline;column-gap:7px;font:600 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":[{"e":"span","a":[],"c":[{"t":["","r.leading",""]}]},{"e":"span","a":[["style","white-space:nowrap"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:14px;margin-right:7px"]],"c":[{"t":["","r.middle",""]}]},{"t":["","r.trailing",""]}]}]},"\n",{"e":"span","a":[["style","display:block;margin-top:5px;font:10px/1.3 'Space Mono',monospace;letter-spacing:.08em;text-transform:uppercase"]],"c":[{"t":["","r.meta",""]}]},"\n"]},"\n",{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]},"\n"]},"\n",{"if":"r.isOpen","c":["\n",{"e":"div","a":[["id",{"w":"r.regionId"}],["class","reading"],["style","padding:16px 6px 8px"]],"c":["\n",{"for":"r.reading.paras","as":"p","c":["\n",{"e":"p","a":[["class","rp"]],"c":[{"t":["","p",""]}]},"\n"]},"\n",{"if":"r.reading.note","c":["\n",{"e":"p","a":[["class","rnote"]],"c":[{"t":["","r.reading.note",""]}]},"\n"]},"\n",{"for":"r.reading.blocks","as":"b","c":["\n",{"e":"div","a":[["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"if":"b.glyph","c":[{"e":"span","a":[["class",{"p":["rh-dot ","b.markClass",""]}],["aria-hidden","true"],["style",{"p":["background:","b.color",""]}]],"c":[{"t":["","b.glyph",""]}]}]},{"e":"span","a":[],"c":[{"t":["","b.title",""]}]}]},"\n",{"e":"p","a":[["class","rp"]],"c":[{"t":["","b.text",""]}]},"\n",{"if":"b.houseTitle","c":["\n",{"e":"p","a":[["class","rp"]],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","b.houseTitle",""]}]},{"t":[" ","b.houseText",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"r.reading.hasAspects","c":["\n",{"e":"div","a":[["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","r.reading.aspectsTitle",""]}]},"\n",{"e":"ul","a":[["class","rlist"]],"c":["\n",{"for":"r.reading.aspects","as":"x","c":["\n",{"e":"li","a":[["key",{"w":"x.key"}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"],["style","margin-top:3px"]],"c":[{"e":"path","a":[["d",{"w":"x.icon"}]],"c":[]}]},{"e":"span","a":[],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","x.title",""]}]}," ",{"e":"span","a":[["style","font:11px 'Space Mono',monospace"]],"c":[{"t":["","x.orb",""]}]},{"e":"br","a":[],"c":[]},{"t":["","x.text",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"r.reading.ask","c":["\n",{"e":"div","a":[["class","ask"]],"c":[{"e":"b","a":[],"c":["Para conversar"]},{"t":["","r.reading.ask",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"emptyList","c":["\n",{"e":"p","a":[["style","margin:0;padding:16px 4px;font-size:15px"]],"c":[{"t":["","emptyText",""]}]},"\n"]},"\n"]},"\n",{"if":"showMore","c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"toggleMore"}],["style","display:block;width:100%;min-height:48px;margin-top:10px;border:1.5px solid #2A1520;background:transparent;color:#2A1520;font:600 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":[{"t":["","moreLabel",""]}]},"\n"]},"\n"]},"\n",{"if":"showExtras","c":["\n",{"e":"section","a":[["aria-labelledby","vin-d-mas"],["style","margin-top:28px;border-top:1.5px solid #2A1520"]],"c":["\n",{"e":"h2","a":[["id","vin-d-mas"],["style","margin:12px 0 4px;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":["Más del vínculo"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Contactos dobles"]},{"e":"span","a":[["style","font:11px 'Space Mono',monospace"]],"c":[{"t":["","extras.doublesCount",""]}]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":["Cuando dos planetas se tocan en las dos direcciones, el contacto pesa el doble: es de lo que más se nota entre ustedes."]},"\n",{"if":"extras.hasDoubles","c":["\n",{"e":"ul","a":[["class","rlist"],["style","margin-top:10px"]],"c":["\n",{"for":"extras.doubles","as":"d","c":["\n",{"e":"li","a":[["key",{"w":"d.key"}],["style","display:block"]],"c":[{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"d.open"}],["style","display:block;width:100%;padding:0;border:0;background:transparent;color:inherit;text-align:left;cursor:pointer;font:inherit"]],"c":[{"e":"b","a":[["style","display:block;font-weight:600"]],"c":[{"t":["","d.title",""]}]},{"t":["","d.text",""]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"extras.noDoubles","c":[{"e":"p","a":[["class","rp"],["style","margin-top:10px"]],"c":["No hay contactos dobles entre los puntos a la vista."]}]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Sus planetas en tus casas"]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":["En qué áreas de la vida de cada quien «cae» la otra persona."]},"\n",{"for":"extras.overlays","as":"o","c":["\n",{"e":"div","a":[["key",{"w":"o.key"}],["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","o.title",""]}]},"\n",{"if":"o.hasRows","c":["\n",{"e":"ul","a":[["class","rlist"]],"c":["\n",{"for":"o.rows","as":"h","c":["\n",{"e":"li","a":[["key",{"w":"h.key"}],["style","display:block"]],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","h.house",""]}]},{"t":[", ","h.area",": ","h.names",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"o.note","c":[{"e":"p","a":[["class","rp"]],"c":[{"t":["","o.note",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Elementos de cada quien"]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"div","a":[["role","table"],["aria-label","Planetas por elemento"],["style","display:grid;grid-template-columns:72px minmax(0,1fr) minmax(0,1fr);gap:0 10px;font-size:15px"]],"c":["\n",{"e":"span","a":[["role","columnheader"],["style","padding:6px 0;font:11px 'Space Mono',monospace;letter-spacing:.1em"]],"c":[]},"\n",{"e":"span","a":[["role","columnheader"],["style","padding:6px 0;font:11px 'Space Mono',monospace;letter-spacing:.1em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","extras.nameA",""]}]},"\n",{"e":"span","a":[["role","columnheader"],["style","padding:6px 0;font:11px 'Space Mono',monospace;letter-spacing:.1em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","extras.nameB",""]}]},"\n",{"for":"extras.elementRows","as":"e","c":["\n",{"e":"span","a":[["key",{"p":["","e.key","-l"]}],["role","rowheader"],["aria-label",{"w":"e.aria"}],["style","padding:7px 0;border-top:1px solid rgba(42,21,32,.25);font-weight:600"]],"c":[{"t":["","e.label",""]}]},"\n",{"e":"span","a":[["key",{"p":["","e.key","-a"]}],["aria-hidden","true"],["style","padding:7px 0;border-top:1px solid rgba(42,21,32,.25);letter-spacing:.12em"]],"c":[{"t":["","e.a",""]}]},"\n",{"e":"span","a":[["key",{"p":["","e.key","-b"]}],["aria-hidden","true"],["style","padding:7px 0;border-top:1px solid rgba(42,21,32,.25);letter-spacing:.12em"]],"c":[{"t":["","e.b",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["class","rp"],["style","margin-top:12px"]],"c":[{"t":["","extras.elementText",""]}]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Lenguajes del amor"]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":["Venus dice cómo quiere cada quien; Marte, qué le enciende."]},"\n",{"for":"extras.love","as":"l","c":["\n",{"e":"div","a":[["key",{"w":"l.key"}],["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","l.name",""]}]},"\n",{"e":"p","a":[["class","rp"],["style","margin-bottom:6px"]],"c":[{"t":["","l.venus",""]}]},"\n",{"e":"p","a":[["class","rp"]],"c":[{"t":["","l.mars",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Tabla de aspectos"]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 0 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"],["style","margin-left:4px"]],"c":[{"t":["Filas: ","extras.nameA",". Columnas: ","extras.nameB",". Toca un aspecto para leerlo."]}]},"\n",{"if":"extras.hasGrid","c":["\n",{"e":"div","a":[["role","grid"],["aria-label","Tabla de aspectos"],["style","margin-top:10px"]],"c":["\n",{"e":"div","a":[["role","row"],["style",{"p":["display:grid;grid-template-columns:","extras.gridColumns",""]}]],"c":["\n",{"for":"extras.header","as":"c","c":["\n",{"e":"span","a":[["key",{"w":"c.key"}],["role","columnheader"],["aria-label",{"w":"c.aria"}],["class","glyph"],["style","display:grid;place-items:center;height:28px;font-size:15px"]],"c":[{"t":["","c.text",""]}]},"\n"]},"\n"]},"\n",{"for":"extras.grid","as":"g","c":["\n",{"e":"div","a":[["key",{"w":"g.key"}],["role","row"],["style",{"p":["display:grid;grid-template-columns:","extras.gridColumns",""]}]],"c":["\n",{"e":"span","a":[["role","rowheader"],["aria-label",{"w":"g.headAria"}],["class","glyph"],["style","display:grid;place-items:center;height:30px;font-size:15px"]],"c":[{"t":["","g.head",""]}]},"\n",{"for":"g.cells","as":"x","c":["\n",{"e":"span","a":[["key",{"w":"x.key"}],["style","display:contents"]],"c":[{"if":"x.has","c":["\n",{"e":"button","a":[["type","button"],["role","gridcell"],["onClick",{"on":"click","w":"x.open"}],["aria-label",{"w":"x.aria"}],["style",{"p":["display:grid;place-items:center;height:30px;margin:0;padding:0;border:.5px solid rgba(42,21,32,.3);background:","x.bg",";color:#2A1520;font:15px/1 system-ui,sans-serif;cursor:pointer"]}]],"c":[{"t":["","x.text",""]}]},"\n"]},"\n",{"if":"x.none","c":[{"e":"span","a":[["role","gridcell"],["style","display:block;height:30px;box-sizing:border-box;border:.5px solid rgba(42,21,32,.3)"]],"c":[]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"showCompExtras","c":["\n",{"e":"section","a":[["aria-labelledby","vin-d-mas-c"],["style","margin-top:28px;border-top:1.5px solid #2A1520"]],"c":["\n",{"e":"h2","a":[["id","vin-d-mas-c"],["style","margin:12px 0 4px;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":["Más de la relación"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Lo que está activo este mes"]},{"e":"span","a":[["style","font:11px 'Space Mono',monospace"]],"c":[{"t":["","compExtras.transitCount",""]}]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":["Los planetas de hoy y de los próximos 30 días tocando la carta compuesta: los temas que se mueven entre ustedes."]},"\n",{"if":"compExtras.hasTransits","c":["\n",{"e":"ul","a":[["class","rlist"],["style","margin-top:10px"]],"c":["\n",{"for":"compExtras.transits","as":"t","c":["\n",{"e":"li","a":[["key",{"w":"t.key"}],["style","display:grid;grid-template-columns:76px minmax(0,1fr);gap:10px"]],"c":[{"e":"span","a":[["style",{"p":["align-self:start;padding:2px 6px;border:1px solid #2A1520;background:","t.bg",";font:11px/1.4 'Space Mono',monospace;text-align:center"]}]],"c":[{"t":["","t.when",""]}]},{"e":"span","a":[],"c":[{"e":"b","a":[["style","display:block;font-weight:600"]],"c":[{"t":["","t.title",""]}]},{"t":["","t.text",""]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"compExtras.noTransits","c":[{"e":"p","a":[["class","rp"],["style","margin-top:10px"]],"c":["Este mes no hay tránsitos exactos sobre la compuesta: un tiempo tranquilo."]}]},"\n"]},"\n"]},"\n",{"if":"compExtras.hasDavison","c":["\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Carta Davison"]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"p","a":[["class","rnote"]],"c":[{"t":["Otra carta de la relación: la de un momento y un lugar reales, a mitad de camino entre los dos nacimientos. ","compExtras.davison.moment","."]}]},"\n",{"for":"compExtras.davison.paras","as":"p","c":["\n",{"e":"p","a":[["key",{"w":"p.key"}],["class","rp"],["style","margin-top:10px"]],"c":[{"t":["","p.text",""]}]},"\n"]},"\n",{"e":"ul","a":[["class","rlist"],["style","margin-top:6px"]],"c":["\n",{"for":"compExtras.davison.rows","as":"r","c":["\n",{"e":"li","a":[["key",{"w":"r.key"}],["style","display:flex;justify-content:space-between;gap:10px"]],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","r.name",""]}]},{"e":"span","a":[],"c":[{"t":["","r.where",""]}]}]},"\n"]},"\n"]},"\n",{"if":"compExtras.davison.note","c":[{"e":"p","a":[["style","margin:8px 0 0;font-size:14px;line-height:1.35"]],"c":[{"t":["","compExtras.davison.note",""]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-labelledby","vin-d-tuyo"],["style","margin-top:28px;border-top:1.5px solid #2A1520"]],"c":["\n",{"e":"h2","a":[["id","vin-d-tuyo"],["style","margin:12px 0 4px;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase"]],"c":["Lo tuyo"]},"\n",{"e":"div","a":[["style","display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 10px"]],"c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"mine.shareImage"}],["style","display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 8px;border:1.5px solid #2A1520;background:#2A1520;color:#F3C4B4;font:600 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M8 10V2M5 5l3-3 3 3M3 9v4.5h10V9"]],"c":[]}]},"Compartir imagen"]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"mine.printReport"}],["style","display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 8px;border:1.5px solid #2A1520;background:transparent;color:#2A1520;font:600 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M4 6V2h8v4M4 12H2.5V6.5h11V12H12M4.5 9.5h7V14h-7z"]],"c":[]}]},"Guardar PDF"]},"\n"]},"\n",{"if":"mine.shareNote","c":[{"e":"p","a":[["role","status"],["style","margin:0 0 8px;font-size:13px"]],"c":[{"t":["","mine.shareNote",""]}]}]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Tus personas"]},{"e":"span","a":[["style","font:11px 'Space Mono',monospace"]],"c":[{"t":["","mine.count",""]}]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"div","a":[["style","display:grid;grid-template-columns:1fr 1fr;gap:8px"]],"c":["\n",{"for":"mine.saveButtons","as":"s","c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["key",{"w":"s.key"}],["onClick",{"on":"click","w":"s.save"}],["aria-pressed",{"w":"s.pressed"}],["style","min-height:44px;padding:6px 8px;border:1.5px solid #2A1520;background:transparent;color:#2A1520;font:600 14px/1.2 'Inter Tight',system-ui,sans-serif;cursor:pointer;overflow:hidden;text-overflow:ellipsis"]],"c":[{"t":["","s.label",""]}]},"\n"]},"\n"]},"\n",{"if":"mine.noPeople","c":[{"e":"p","a":[["class","rp"],["style","margin-top:12px"]],"c":["Guarda a las personas con las que te comparas para volver a ellas cuando quieras y ver con quién tienes más afinidad en cada área."]}]},"\n",{"if":"mine.hasPeople","c":["\n",{"e":"ul","a":[["class","rlist"],["style","margin-top:12px"]],"c":["\n",{"for":"mine.people","as":"p","c":["\n",{"e":"li","a":[["key",{"w":"p.key"}],["style","display:block"]],"c":["\n",{"e":"span","a":[["style","display:flex;justify-content:space-between;gap:8px"]],"c":[{"e":"b","a":[["style","font-weight:600"]],"c":[{"t":["","p.name",""]}]},{"e":"span","a":[["style","font:11px/1.6 'Space Mono',monospace"]],"c":[{"t":["","p.date",""]}]}]},"\n",{"e":"span","a":[["style","display:flex;flex-wrap:wrap;gap:6px;margin-top:6px"]],"c":["\n",{"if":"p.other","c":[{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"p.load"}],["aria-label",{"w":"p.withAria"}],["style","min-height:34px;padding:0 10px;border:1px solid #2A1520;background:transparent;color:#2A1520;font:500 13px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":[{"t":["","p.withLabel",""]}]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"p.asFirst"}],["aria-label",{"w":"p.firstAria"}],["style","min-height:34px;padding:0 10px;border:1px solid #2A1520;background:transparent;color:#2A1520;font:500 13px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["Poner primero"]},"\n"]},"\n",{"e":"button","a":[["type","button"],["class","chip"],["onClick",{"on":"click","w":"p.remove"}],["aria-label",{"w":"p.removeAria"}],["style","min-height:34px;padding:0 10px;border:1px solid rgba(42,21,32,.5);background:transparent;color:#2A1520;font:500 13px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["Quitar"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"if":"mine.hasRanked","c":["\n",{"e":"div","a":[["class","rblock"]],"c":["\n",{"e":"h3","a":[["class","rh"]],"c":[{"t":["","mine.rankTitle",""]}]},"\n",{"e":"div","a":[["role","group"],["aria-label","Área para comparar"],["style","display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"]],"c":["\n",{"for":"mine.areaChips","as":"c","c":["\n",{"e":"button","a":[["type","button"],["class","chip"],["key",{"w":"c.key"}],["onClick",{"on":"click","w":"c.pick"}],["aria-pressed",{"w":"c.pressed"}],["style",{"p":["min-height:32px;padding:0 10px;border:1px solid #2A1520;background:","c.bg",";color:","c.ink",";font:500 13px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]}]],"c":[{"t":["","c.label",""]}]},"\n"]},"\n"]},"\n",{"for":"mine.ranked","as":"r","c":["\n",{"e":"button","a":[["type","button"],["class","row-btn"],["key",{"w":"r.key"}],["onClick",{"on":"click","w":"r.load"}],["aria-label",{"w":"r.aria"}],["aria-expanded","false"],["style","display:grid;grid-template-columns:minmax(0,1fr) 90px 44px;align-items:center;gap:10px;width:100%;min-height:44px;box-sizing:border-box;padding:4px 4px;border:0;border-top:1px solid rgba(42,21,32,.25);background:transparent;color:#2A1520;text-align:left;cursor:pointer;font:inherit"]],"c":["\n",{"e":"span","a":[["style","min-width:0"]],"c":[{"e":"b","a":[["style","display:block;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"]],"c":[{"t":["","r.name",""]}]},{"e":"span","a":[["style","font-size:13px"]],"c":[{"t":["","r.top",""]}]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","position:relative;display:block;height:6px;box-sizing:border-box;border:1px solid currentColor"]],"c":[{"e":"span","a":[["class","bar"],["style",{"p":["position:absolute;left:0;top:0;bottom:0;width:","r.width",";background:currentColor"]}]],"c":[]}]},"\n",{"e":"span","a":[["style","text-align:right;font:600 15px/1 'Inter Tight',system-ui,sans-serif;font-variant-numeric:tabular-nums"]],"c":[{"t":["","r.pctText",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"details","a":[["style","border-bottom:1px solid rgba(42,21,32,.42)"]],"c":["\n",{"e":"summary","a":[["class","v-sum"],["style","display:flex;align-items:center;gap:10px;min-height:48px;padding:0 4px;cursor:pointer"]],"c":[{"e":"span","a":[["style","flex:1;font:500 16px/1.25 'Inter Tight',system-ui,sans-serif"]],"c":["Tus notas"]},{"if":"mine.hasNote","c":[{"e":"span","a":[["aria-label","Hay notas"],["style","width:8px;height:8px;border-radius:50%;background:#2A1520"]],"c":[]}]},{"e":"svg","a":[["class","chev"],["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 16 16"],["fill","none"],["stroke","currentColor"],["stroke-width","1.7"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3.5 6 8 10.5 12.5 6"]],"c":[]}]}]},"\n",{"e":"div","a":[["style","padding:4px 4px 14px"]],"c":["\n",{"e":"label","a":[["class","lbl"],["for","vin-d-notas"],["style","margin-bottom:6px"]],"c":[{"t":["","mine.noteLabel",""]}]},"\n",{"e":"textarea","a":[["id","vin-d-notas"],["value",{"w":"mine.note"}],["onChange",{"on":"change","w":"mine.setNote"}],["rows","5"],["placeholder","Lo que quieras recordar de este vínculo: fechas, conversaciones, lo que notaste en una lectura…"],["style","display:block;width:100%;box-sizing:border-box;padding:10px;border:1.5px solid #2A1520;border-radius:0;background:transparent;color:#2A1520;font:16px/1.45 'Inter Tight',system-ui,sans-serif;resize:vertical"]],"c":[""]},"\n",{"e":"p","a":[["style","margin:6px 0 0;font-size:13px;line-height:1.35"]],"c":["Se guardan solo en este navegador."]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]}]}]}, {
  Logic: Component
});
})();

ASTRO_BOARDS["biblioteca"] = (function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      tab: 'signos',
      sel: {
        signos: 0,
        planetas: 'sun',
        casas: 1,
        aspectos: 'trine',
        elem: { kind: 'element', id: 'fuego' },
        rueda: 0
      }
    };
  }

  static makeAstroEngine() { return makeAstro(); }

  art(t) { return /^(Sol|Nodo)\b/.test(t) ? 'el ' + t : /^Luna\b/.test(t) ? 'la ' + t : t; }
  Art(t) { const s = this.art(t); return s.charAt(0).toUpperCase() + s.slice(1); }

  astro() {
    if (!this._astro) this._astro = Component.makeAstroEngine();
    return this._astro;
  }

  today() {
    if (!this._today) {
      const astro = this.astro();
      const date = new Date();
      const positions = astro.positions(date);
      this._today = { positions, aspects: astro.aspects(Object.values(positions)) };
    }
    return this._today;
  }

  select(tab, value) {
    this.setState(state => ({ sel: { ...state.sel, [tab]: value } }));
  }

  openSign(index) {
    this.setState(state => ({ tab: 'signos', sel: { ...state.sel, signos: index } }));
  }

  capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  wordStyle(text) {
    // Advances in em for the display capitals, with a separate cross-axis fit for the word column.
    const widths = {
      A: .43, C: .41, D: .45, E: .36, G: .44, I: .19, L: .34,
      M: .57, N: .46, O: .45, P: .40, R: .43, S: .40, T: .38, U: .44
    };
    const advance = Array.from(text).reduce((sum, letter) => sum + widths[letter], 0);
    const size = Math.round(944 / advance);
    return { text, size, scale: Math.min(1, 163 / (size * .78)).toFixed(3) };
  }

  cards() {
    const raw = {
      aries: ['IV', 'El Emperador', 'img/m04.jpg'],
      tauro: ['V', 'El Hierofante', 'img/m05.jpg'],
      geminis: ['VI', 'Los Enamorados', 'img/m06.jpg'],
      cancer: ['VII', 'El Carro', 'img/m07.jpg'],
      leo: ['VIII', 'La Fuerza', 'img/m08.jpg'],
      virgo: ['IX', 'El Ermitaño', 'img/m09.jpg'],
      libra: ['XI', 'La Justicia', 'img/m11.jpg'],
      escorpio: ['XIII', 'La Muerte', 'img/m13.jpg'],
      sagitario: ['XIV', 'La Templanza', 'img/m14.jpg'],
      capricornio: ['XV', 'El Diablo', 'img/m15.jpg'],
      acuario: ['XVII', 'La Estrella', 'img/m17.jpg'],
      piscis: ['XVIII', 'La Luna', 'img/m18.jpg'],
      sun: ['XIX', 'El Sol', 'img/m19.jpg'],
      moon: ['II', 'La Sacerdotisa', 'img/m02.jpg'],
      mercury: ['I', 'El Mago', 'img/m01.jpg'],
      venus: ['III', 'La Emperatriz', 'img/m03.jpg'],
      mars: ['XVI', 'La Torre', 'img/m16.jpg'],
      jupiter: ['X', 'La Rueda de la Fortuna', 'img/m10.jpg'],
      saturn: ['XXI', 'El Mundo', 'img/m21.jpg'],
      uranus: ['0', 'El Loco', 'img/m00.jpg'],
      neptune: ['XII', 'El Colgado', 'img/m12.jpg'],
      pluto: ['XX', 'El Juicio', 'img/m20.jpg']
    };
    return Object.fromEntries(Object.entries(raw).map(([id, [number, name, blob]]) =>
      [id, { caption: number + ' · ' + name, img: '' + blob, label: 'Arcano mayor' }]
    ));
  }

  elements() {
    const notes = this.elementNotes();
    return [
      ['fuego', 'Fuego', '#E5937F', 'M6 1.5L11 10.5H1Z', 'el fuego'],
      ['tierra', 'Tierra', '#C2D1A9', 'M1 1.5h10L6 10.5ZM3.2 5h5.6', 'la tierra'],
      ['aire', 'Aire', '#F2DC8F', 'M6 1.5L11 10.5H1ZM2.8 7h6.4', 'el aire'],
      ['agua', 'Agua', '#A9C8D8', 'M1 1.5h10L6 10.5Z', 'el agua']
    ].map(([id, label, color, mark, withArticle]) => ({
      id, label, color, mark, text: notes[id].text,
      suitLine: 'En el tarot, ' + withArticle + ' es el palo de ' + notes[id].suit + '.'
    }));
  }

  signCatalog(astro, elements, bodies, cards) {
    const notes = this.signNotes();
    return astro.SIGNS.map(sign => {
      const element = elements.find(item => item.id === sign.element);
      const ruler = bodies[sign.ruler];
      const traditional = bodies[sign.rulerTrad];
      const [light, shadow] = notes[sign.i];
      return {
        ...sign, light, shadow, color: element.color, mark: element.mark, card: cards[sign.id],
        kind: element.label + ' · ' + sign.modality,
        rulerName: ruler.name,
        rulerGlyph: ruler.glyph,
        hasTraditional: sign.rulerTrad !== sign.ruler,
        traditionalName: traditional.name,
        traditionalGlyph: traditional.glyph,
        keywordLine: this.capitalize(sign.keywords.join(' · ')),
        tags: [
          { label: element.label, bg: element.color },
          { label: sign.modality, bg: 'transparent' },
          { label: sign.polarity, bg: 'transparent' }
        ]
      };
    });
  }

  planetCatalog(astro, signs, positions, cards) {
    const functions = this.planetFunctions();
    return astro.BODIES.map(body => {
      const current = positions[body.id];
      const sign = signs[current.sign];
      const isNode = body.id === 'node';
      const modern = signs.filter(sign => sign.ruler === body.id).map(sign => sign.name);
      const traditional = signs.filter(sign => sign.rulerTrad === body.id && sign.ruler !== body.id).map(sign => sign.name);
      const extra = traditional.length ? ' (y ' + traditional.join(' y ') + ' en la tradición)' : '';
      return {
        ...body, sign: current.sign, retro: current.retro,
        card: isNode ? { ...sign.card, label: 'Arcano de ' + sign.name } : cards[body.id],
        position: current.deg + '° ' + sign.name,
        motion: isNode ? 'Nodo medio' : (current.retro ? 'Retrógrado' : 'Directo'),
        rules: modern.length ? 'Rige ' + modern.join(' y ') + extra : 'Punto orbital de la Luna',
        functionLabel: this.capitalize(functions[body.id]) + '.'
      };
    });
  }

  aspectDiagram(angle, color, width, dash) {
    const x1 = 9;
    const y1 = 45;
    const radians = angle * Math.PI / 180;
    const x2 = Number((45 - 36 * Math.cos(radians)).toFixed(2));
    const y2 = Number((45 + 36 * Math.sin(radians)).toFixed(2));
    const path = angle === 0 ? 'M10.2 35.7A36 36 0 0 0 10.2 54.3'
      : 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2;
    return { x1, y1, x2, y2, color, width, dash, path };
  }

  aspectCatalog(astro, today, bodies) {
    const notes = this.aspectNotes();
    const lines = {
      conjunction: ['#F8E6EE', 1.6, 'none', 'M10 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM9 5l3-3'],
      sextile: ['#C2D1A9', 1.4, '4 4', 'M7 1.5v11M2.2 4.25l9.6 5.5M2.2 9.75l9.6-5.5'],
      square: ['#E5937F', 1.6, '6 5', 'M2.5 2.5h9v9h-9Z'],
      trine: ['#A9C8D8', 1.6, 'none', 'M7 2l5.2 9.5H1.8Z'],
      quincunx: ['#F1C6DA', 1.2, '1 4', 'M2 8h10M4 4l3 4 3-4M7 8v4'],
      opposition: ['#E5937F', 2, 'none', 'M5.5 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM12.5 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM5.5 7h3']
    };
    const natureColors = { armónico: '#C2D1A9', tenso: '#E5937F', neutro: 'transparent', ajuste: '#F1C6DA' };
    const order = ['trine', 'conjunction', 'sextile', 'square', 'opposition', 'quincunx'];
    return order.map(id => {
      const aspect = astro.ASPECTS.find(item => item.id === id);
      const [verb, example] = notes[id];
      const [color, width, dash, icon] = lines[id];
      const neutral = aspect.nature === 'neutro';
      const matching = today.filter(hit => hit.type === id);
      const pairs = matching.map(hit => ({
        label: bodies[hit.a].name + ' · ' + bodies[hit.b].name + ' · '
          + hit.orb.toFixed(1).replace('.', ',') + '° de orbe'
      }));
      const first = matching[0];
      const related = first && [bodies[first.a], bodies[first.b]].find(body => body.id !== 'node');
      return {
        ...aspect, icon, example, pairs,
        diagram: this.aspectDiagram(aspect.angle, color, width, dash),
        measure: aspect.angle + '° · orbe ' + String(aspect.orb).replace('.', ',') + '°',
        natureBg: natureColors[aspect.nature],
        natureFg: neutral ? '#F8E6EE' : '#2A1520',
        natureBorder: neutral ? '#F8E6EE' : 'transparent',
        sentence: 'Dos planetas en ' + aspect.name.toLowerCase() + ' ' + verb + '.',
        card: related && { ...related.card, label: 'Arcano de ' + related.name }
      };
    });
  }

  catalog() {
    if (!this._catalog) {
      const astro = this.astro();
      const today = this.today();
      const cards = this.cards();
      const elements = this.elements();
      const modalities = Object.entries(this.modalityNotes()).map(([id, text]) =>
        ({ id, label: this.capitalize(id), text })
      );
      const bodyMetadata = Object.fromEntries(astro.BODIES.map(body => [body.id, body]));
      const signs = this.signCatalog(astro, elements, bodyMetadata, cards);
      const planets = this.planetCatalog(astro, signs, today.positions, cards);
      const planetsById = Object.fromEntries(planets.map(body => [body.id, body]));
      const houses = this.houseNotes().map(([area, keywords, reading], index) => ({
        area, title: this.capitalize(area), keywords, reading, number: index + 1,
        type: ['Angular', 'Sucedente', 'Cadente'][index % 3], sign: signs[index]
      }));
      this._catalog = {
        signs, planets, planetsById, houses, elements, modalities,
        aspects: this.aspectCatalog(astro, today.aspects, planetsById)
      };
    }
    return this._catalog;
  }

  chip(on) {
    return {
      pressed: String(on),
      bg: on ? '#A9C8D8' : 'transparent',
      fg: on ? '#4B2D42' : '#F8E6EE'
    };
  }

  tile(tab, value, color = 'light') {
    const on = this.state.sel[tab] === value;
    return {
      className: on ? 'b-tile b-selected-' + color : 'b-tile',
      pressed: String(on),
      pick: () => this.select(tab, value)
    };
  }

  matrix(data, selection) {
    const selected = (kind, id) => selection.kind === kind && selection.id === id;
    const header = (item, kind) => ({
      ...item, ...this.chip(selected(kind, item.id)),
      pick: () => this.select('elem', { kind, id: item.id })
    });
    const elementHeaders = data.elements.map(item => header(item, 'element'));
    const matrixRows = data.modalities.map(modality => ({
      ...header(modality, 'modality'),
      cells: data.elements.map(element => {
        const sign = data.signs.find(item => item.element === element.id && item.modality === modality.id);
        const on = selected('element', element.id) || selected('modality', modality.id);
        return {
          ...sign, opacity: on ? 1 : .35, fg: on ? '#2A1520' : '#F8E6EE',
          pick: () => this.openSign(sign.i)
        };
      })
    }));
    return { elementHeaders, matrixRows };
  }

  skyForSigns(signs, data, signPanel = false) {
    const bodies = data.planets.filter(body => signs.some(sign => sign.i === body.sign)).map(body => ({
      glyph: body.glyph,
      label: body.name + ' · ' + body.position + (body.retro ? ' · retrógrado' : '')
    }));
    let label = 'Hoy, en estos signos';
    if (signs.length === 1) {
      const name = signs[0].name;
      label = bodies.length ? (signPanel ? 'Hoy pasan por aquí:' : 'Hoy, en ' + name)
        : 'Hoy no hay planetas en ' + name + '.';
    }
    return { label, bodies, hasBodies: bodies.length > 0, hasPairs: false };
  }

  detailFor(tab, sel, data) {
    let detail;
    switch (tab) {
      case 'signos': {
        const sign = data.signs[sel.signos];
        detail = { key: sign.id, title: sign.name, glyph: sign.glyph, sign,
          card: sign.card, sky: this.skyForSigns([sign], data, true) };
        break;
      }
      case 'planetas': {
        const planet = data.planetsById[sel.planetas];
        detail = { key: planet.id, title: planet.name, glyph: planet.glyph, planet, card: planet.card };
        break;
      }
      case 'casas': {
        const house = data.houses[sel.casas - 1];
        const sign = house.sign;
        detail = { key: house.number, title: house.title, house, sign,
          card: { ...sign.card, label: 'Arcano de ' + sign.name }, sky: this.skyForSigns([sign], data) };
        break;
      }
      case 'aspectos': {
        const aspect = data.aspects.find(item => item.id === sel.aspectos);
        const sky = {
          label: aspect.pairs.length ? 'Hoy, dentro del orbe' : 'Hoy no se forma este aspecto.',
          hasBodies: false, hasPairs: aspect.pairs.length > 0, pairs: aspect.pairs
        };
        detail = { key: aspect.id, title: aspect.name, aspect, card: aspect.card, sky };
        break;
      }
      case 'elem': {
        const { kind, id } = sel.elem;
        const isElement = kind === 'element';
        const group = (isElement ? data.elements : data.modalities).find(item => item.id === id);
        const signs = data.signs.filter(sign => sign[kind] === id);
        const entries = signs.map(sign => ({ ...sign, pick: () => this.openSign(sign.i) }));
        detail = { key: id, title: group.label, matrix: { ...group, hasSuit: isElement, signs: entries },
          sky: this.skyForSigns(signs, data) };
        break;
      }
      case 'rueda': {
        const house = data.houses[sel.rueda];
        const sign = house.sign;
        const title = sign.name + ' · casa ' + house.number;
        const topic = house.area.startsWith('el ') ? 'del ' + house.area.slice(3) : 'de ' + house.area;
        const wheelSentence = sign.name + ' y la casa ' + house.number + ' hablan ' + topic
          + ' (' + house.keywords + '). ' + this.Art(sign.rulerName) + ' rige ' + sign.name + '.';
        detail = { key: house.number, title, glyph: sign.glyph, sign, wheelSentence,
          card: { ...sign.card, label: 'Arcano de ' + sign.name }, sky: this.skyForSigns([sign], data) };
        break;
      }
    }
    return {
      ...detail,
      key: tab + '-' + detail.key,
      showGlyph: Boolean(detail.glyph),
      hasCard: Boolean(detail.card),
      hasSky: Boolean(detail.sky),
      announcement: detail.planet ? detail.title + '. Hoy, ' + detail.planet.position + '. ' + detail.planet.motion + '.'
        : detail.house ? 'Casa ' + detail.house.number + '. ' + detail.title : detail.title
    };
  }

  renderVals() {
    const { tab, sel } = this.state;
    const data = this.catalog();
    const definitions = [
      ['signos', 'Signos', 'SIGNOS'], ['planetas', 'Planetas', 'PLANETAS'],
      ['casas', 'Casas', 'CASAS'], ['aspectos', 'Aspectos', 'ASPECTOS'],
      ['elem', 'Elementos y modalidades', 'ELEMENTOS'], ['rueda', 'Rueda', 'RUEDA']
    ];
    const tabs = definitions.map(([id, label]) => ({
      label, ...this.chip(id === tab), pick: () => this.setState({ tab: id })
    }));
    const word = this.wordStyle(definitions.find(([id]) => id === tab)[2]);
    return {
      tabs, word,
      showSigns: tab === 'signos', showPlanets: tab === 'planetas', showHouses: tab === 'casas',
      showAspects: tab === 'aspectos', showMatrix: tab === 'elem', showWheel: tab === 'rueda',
      signTiles: data.signs.map(sign => ({ ...sign, ...this.tile('signos', sign.i, 'ink') })),
      planetTiles: data.planets.map(planet => ({ ...planet, ...this.tile('planetas', planet.id) })),
      houseTiles: data.houses.map(house => ({ ...house, ...this.tile('casas', house.number) })),
      aspectTiles: data.aspects.map(aspect => ({ ...aspect, ...this.tile('aspectos', aspect.id) })),
      ...this.matrix(data, sel.elem),
      wheel: tab === 'rueda' ? this.referenceWheel(data.signs, sel.rueda, index => this.select('rueda', index)) : {},
      detail: this.detailFor(tab, sel, data)
    };
  }
  signNotes() {
    return [
      ['Te animas a dar el primer paso cuando algo te importa.', 'Con la prisa, puedes decidir antes de escuchar.'],
      ['Creas estabilidad con los pequeños cuidados de cada día.', 'A veces sostienes una costumbre que ya dejó de darte calma.'],
      ['Tus preguntas abren conversaciones que acercan a la gente.', 'Si saltas de tema muy pronto, puedes dejar a alguien con ganas de hablar.'],
      ['Recuerdas los detalles que hacen que alguien se sienta en casa.', 'Cuando algo te hiere, puedes cerrarte antes de pedir apoyo.'],
      ['Compartes tu entusiasmo y haces sitio para que otros brillen.', 'Si necesitas que te miren, te cuesta disfrutar lo que haces a solas.'],
      ['Ves el detalle que facilita el día de alguien.', 'Puedes seguir corrigiéndote cuando ya es hora de descansar.'],
      ['Escuchas a cada parte y encuentras un acuerdo que se puede cuidar.', 'Por evitar el roce, puedes dejar para después lo que tú quieres.'],
      ['Te atreves a hablar de lo que duele y acompañas cambios difíciles.', 'Si te sientes vulnerable, puedes intentar controlarlo todo.'],
      ['Tu curiosidad te lleva a lugares e ideas que te ensanchan la vida.', 'Puedes prometer más de lo que cabe en tu tiempo.'],
      ['Le das tiempo a lo importante y cumples lo que prometes.', 'Puedes exigirte resultados incluso cuando necesitas una pausa.'],
      ['Imaginas otras formas de hacer las cosas y reúnes a gente para probarlas.', 'Cuando te incomodas, puedes tomar distancia sin decir qué necesitas.'],
      ['Captas lo que alguien siente y le haces sitio con ternura.', 'Puedes cargar con penas ajenas hasta que te cuesta reconocer las tuyas.']
    ];
  }

  houseNotes() {
    return [
      ['la identidad y el cuerpo', 'cómo empiezas las cosas', 'Mira cómo se nota el planeta en tu cuerpo y en la manera de dar el primer paso.'],
      ['el dinero y lo que valoras', 'recursos propios', 'Mira cómo el planeta influye en lo que guardas, gastas o eliges cuidar.'],
      ['la comunicación y el entorno cercano', 'hermanos, vecinos, estudios básicos', 'Escucha cómo se expresa el planeta en tus conversaciones y en lo que aprendes a diario.'],
      ['el hogar y las raíces', 'familia, lo íntimo', 'Busca al planeta en cómo creas hogar y en lo que guardas para tu intimidad.'],
      ['la creatividad y el placer', 'romance, juego, hijos', 'Observa cómo aparece el planeta cuando juegas, creas o te enamoras.'],
      ['la rutina y la salud', 'trabajo diario, hábitos', 'Fíjate en cómo el planeta toma forma en tu trabajo diario y en el cuidado del cuerpo.'],
      ['la pareja y los socios', 'contratos, el otro', 'Mira qué papel toma el planeta cuando haces acuerdos y compartes decisiones.'],
      ['la intimidad y las crisis', 'lo compartido, herencias', 'Observa cómo aparece el planeta al confiar en alguien o compartir recursos.'],
      ['los viajes y las creencias', 'estudios superiores, filosofía', 'Busca al planeta en las preguntas que te llevan a estudiar, viajar o revisar tus creencias.'],
      ['la vocación y la imagen pública', 'carrera, reputación', 'Mira cómo te ayuda el planeta a asumir responsabilidades y hacer visible tu trabajo.'],
      ['las amistades y los proyectos', 'grupos, futuro', 'Fíjate en qué aporta el planeta a tus amistades y a los planes que haces en grupo.'],
      ['lo oculto y el descanso', 'inconsciente, retiro', 'Atiende a cómo aparece el planeta en tus sueños y en tus ratos de soledad.']
    ];
  }

  aspectNotes() {
    return {
      conjunction: ['funden su energía', 'El Sol en conjunción con Mercurio: tus ideas llevan tu sello personal.'],
      opposition: ['tiran hacia lados opuestos y piden equilibrio', 'La Luna en oposición con Saturno: buscas tiempo para cuidarte entre tus compromisos.'],
      square: ['chocan y te obligan a moverte', 'Marte en cuadratura con Mercurio: un impulso por responder te pide elegir bien las palabras.'],
      trine: ['fluyen juntos sin esfuerzo', 'El Sol en trígono con la Luna: lo que quieres y lo que necesitas van juntos.'],
      sextile: ['se ayudan si les das una oportunidad', 'Venus en sextil con Júpiter: una invitación tuya puede abrir una amistad.'],
      quincunx: ['piden ajustes constantes', 'La Luna en quincuncio con Venus: vas ajustando cuánto espacio necesitas cuando compartes tu tiempo.']
    };
  }

  elementNotes() {
    return {
      fuego: { text: 'El fuego te impulsa a actuar cuando algo te entusiasma. Lo reconoces en las ganas de empezar y en el valor de probar.', suit: 'Bastos' },
      tierra: { text: 'La tierra te ayuda a darle forma a lo que imaginas. La reconoces en el cuidado de tu cuerpo, tus recursos y tus hábitos.', suit: 'Oros' },
      aire: { text: 'El aire te lleva a preguntar, conversar y conectar ideas. Lo reconoces cuando escuchar otra mirada cambia la tuya.', suit: 'Espadas' },
      agua: { text: 'El agua te acerca a lo que sientes y a lo que recuerdas. La reconoces cuando algo pequeño te toca o te despierta ganas de cuidar.', suit: 'Copas' }
    };
  }

  modalityNotes() {
    return {
      cardinal: 'La modalidad cardinal abre camino y pone algo en marcha. La reconoces cuando tomas la iniciativa y das el primer paso.',
      fija: 'La modalidad fija sostiene lo que ya tomó forma. La reconoces cuando cuidas un compromiso y le das tiempo para crecer.',
      mutable: 'La modalidad mutable se adapta cuando cambian las circunstancias. La reconoces cuando ajustas el rumbo y aprovechas lo que aprendiste.'
    };
  }

  planetFunctions() {
    return {
      sun: 'tu identidad y lo que te da energía',
      moon: 'tus emociones y lo que necesitas para sentirte a salvo',
      mercury: 'tu forma de pensar y de comunicar',
      venus: 'cómo amas, qué disfrutas y qué valoras',
      mars: 'cómo deseas, actúas y te defiendes',
      jupiter: 'dónde creces y confías',
      saturn: 'dónde maduras a fuerza de esfuerzo y límites',
      uranus: 'dónde buscas libertad y cambios bruscos',
      neptune: 'dónde sueñas, te inspiras o te confundes',
      pluto: 'dónde vives transformaciones profundas',
      node: 'hacia dónde te empuja el crecimiento'
    };
  }
  wheelPoint(lon, radius) {
    const angle = lon * Math.PI / 180;
    return {
      x: Number((300 - radius * Math.cos(angle)).toFixed(3)),
      y: Number((300 + radius * Math.sin(angle)).toFixed(3))
    };
  }

  wheelPathPoint(lon, radius) {
    const { x, y } = this.wheelPoint(lon, radius);
    return x + ' ' + y;
  }

  wheelSegment(start, inner, outer) {
    const end = start + 30;
    return 'M ' + this.wheelPathPoint(start, outer)
      + ' A ' + outer + ' ' + outer + ' 0 0 0 ' + this.wheelPathPoint(end, outer)
      + ' L ' + this.wheelPathPoint(end, inner)
      + ' A ' + inner + ' ' + inner + ' 0 0 1 ' + this.wheelPathPoint(start, inner) + ' Z';
  }

  referenceWheel(signs, selected, pick) {
    const byElement = { fuego: [], tierra: [], aire: [], agua: [] };
    const marks = {
      cardinal: 'M6 1L11 11H1Z',
      fija: 'M2 2H10V10H2Z',
      mutable: 'M6 2A4 4 0 1 0 6 10A4 4 0 1 0 6 2Z'
    };
    const ticks = [];
    const cusps = [];
    const axes = [];
    for (let lon = 0; lon < 360; lon += 5) {
      ticks.push('M ' + this.wheelPathPoint(lon, 262) + ' L ' + this.wheelPathPoint(lon, lon % 10 === 0 ? 252 : 257));
    }
    const sectors = signs.map((sign, index) => {
      const start = 30 * index;
      const middle = start + 15;
      const number = index + 1;
      const lines = start % 90 === 0 ? axes : cusps;
      lines.push('M ' + this.wheelPathPoint(start, 84) + ' L ' + this.wheelPathPoint(start, 264));
      byElement[sign.element].push(this.wheelSegment(start, 264, 300));
      return {
        glyph: sign.glyph,
        rulerGlyph: sign.rulerGlyph,
        number,
        zodiac: this.wheelPoint(middle, 282),
        ruler: this.wheelPoint(middle, 191),
        modality: this.wheelPoint(middle, 155),
        modalityD: marks[sign.modality],
        house: this.wheelPoint(middle, 112),
        button: this.wheelPoint(middle, 174),
        label: sign.name + ', casa ' + number,
        pressed: String(index === selected),
        pick: () => pick(index)
      };
    });
    return {
      fireD: byElement.fuego.join(' '),
      earthD: byElement.tierra.join(' '),
      airD: byElement.aire.join(' '),
      waterD: byElement.agua.join(' '),
      ticksD: ticks.join(' '),
      cuspsD: cusps.join(' '),
      axesD: axes.join(' '),
      highlightD: this.wheelSegment(30 * selected, 265.5, 298.5),
      sectors
    };
  }

}
return Object.assign({"id":"biblioteca","bg":"#4B2D42","ink":"#F8E6EE","layouts":[{"w":1280,"h":976,"mobile":false,"css":":host{all:initial;display:block;-webkit-font-smoothing:antialiased}\n.ab-root{background:none!important}.ab-root>.grain{display:none!important}\n:host{margin:0;background:#4B2D42}\na{color:#F8E6EE}\na:hover{color:#F2DC8F}\n.grain{position:absolute;inset:0;pointer-events:none;background-image:url(img/grain.svg);mix-blend-mode:overlay;opacity:.55}\n.glyph{font-family:'Noto Sans Symbols','Apple Symbols','Segoe UI Symbol',sans-serif;font-variant-emoji:text;font-weight:700;line-height:1;font-style:normal}\n.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.b-nav:hover{background-color:rgba(248,230,238,.12)}\n.b-chip{transition:background-color .35s cubic-bezier(.2,.8,.2,1),color .35s cubic-bezier(.2,.8,.2,1)}\n.b-chip[aria-pressed=\"false\"]:hover{background-color:rgba(169,200,216,.25)!important}\n.b-tile{transition:translate .35s cubic-bezier(.2,.8,.2,1)}\n.b-tile:hover{translate:0 -6px}\n.b-selected-ink{outline:3px solid #2A1520;outline-offset:-5px}\n.b-selected-light{outline:3px solid #F8E6EE;outline-offset:-5px}\n.b-matrix-cell:hover{outline:2px solid #F8E6EE;outline-offset:-2px}\n.b-wheel-target:hover{background-color:rgba(248,230,238,.12)!important}\n:focus-visible{outline:2px solid #F2DC8F;outline-offset:3px}\n.b-card:focus-visible{outline-color:#2A1520}\n@keyframes b-ficha{from{opacity:.76;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}\n}\n","tpl":[{"e":"div","a":[["class","ab-root"],["style","position:relative;width:1280px;height:976px;overflow:hidden;background:#4B2D42;color:#F8E6EE;font-family:'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"div","a":[["class","grain"]],"c":[]},"\n",{"e":"div","a":[["style","position:relative;display:grid;grid-template-columns:170px 740px 320px;column-gap:16px;height:976px;box-sizing:border-box;padding-right:18px"]],"c":["\n",{"e":"div","a":[["aria-hidden","true"],["style","display:flex;align-items:center;justify-content:center;overflow:hidden"]],"c":["\n",{"e":"span","a":[["style",{"p":["writing-mode:vertical-rl;transform:rotate(180deg) scaleX(","word.scale",");flex:none;font-family:'Big Shoulders Display','Arial Narrow',sans-serif;font-size:","word.size","px;font-weight:900;line-height:.78;color:#E5937F;white-space:nowrap"]}]],"c":[{"t":["","word.text",""]}]},"\n"]},"\n",{"e":"main","a":[["style","min-width:0;padding:24px 0 44px"]],"c":["\n",{"e":"h1","a":[["class","vh"]],"c":["Biblioteca de astrología"]},"\n",{"e":"p","a":[["style","margin:0;max-width:650px;font-size:30px;font-weight:400;line-height:1.05;letter-spacing:-.04em"]],"c":["Signos, planetas, casas y aspectos: lo necesario para leer una carta, y cómo se cruzan con el tarot."]},"\n",{"e":"div","a":[["role","group"],["aria-label","Temas de la biblioteca"],["style","display:flex;flex-wrap:wrap;gap:8px;margin-top:22px"]],"c":["\n",{"for":"tabs","as":"chip","c":["\n",{"e":"button","a":[["type","button"],["class","b-chip"],["onClick",{"on":"click","w":"chip.pick"}],["aria-pressed",{"w":"chip.pressed"}],["style",{"p":["min-height:44px;padding:0 14px;border:1.5px solid #A9C8D8;background:","chip.bg",";color:","chip.fg",";font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","chip.label",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:20px 0 0;padding:9px 14px;background:#A9C8D8;color:#4B2D42;font-family:'Space Mono',monospace;font-size:12px;letter-spacing:.16em;text-transform:uppercase"]],"c":["12 signos / 10 planetas y el nodo / 12 casas / 6 aspectos"]},"\n\n",{"if":"showSigns","c":["\n",{"e":"div","a":[["role","group"],["aria-label","Signos del zodiaco"],["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:24px"]],"c":["\n",{"for":"signTiles","as":"tile","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"tile.className"}],["onClick",{"on":"click","w":"tile.pick"}],["aria-pressed",{"w":"tile.pressed"}],["aria-controls","astrology-detail"],["style",{"p":["position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;min-width:0;min-height:190px;box-sizing:border-box;padding:16px;border:0;background:","tile.color",";color:#2A1520;font:inherit;text-align:left;cursor:pointer"]}]],"c":["\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:60px"]],"c":[{"t":["","tile.glyph",""]}]},"\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","position:absolute;right:16px;top:16px;font-size:20px"]],"c":[{"t":["","tile.rulerGlyph",""]}]},"\n",{"e":"span","a":[["style","display:grid;gap:6px"]],"c":["\n",{"e":"span","a":[["style","font-size:22px;font-weight:600;line-height:1;letter-spacing:-.035em"]],"c":[{"t":["","tile.name",""]}]},"\n",{"e":"span","a":[["style","font-family:'Space Mono',monospace;font-size:11px;line-height:1.35"]],"c":[{"t":["","tile.dates",""]}]},"\n",{"e":"span","a":[["style","display:flex;align-items:center;gap:6px;margin-top:6px;font-size:13px;font-weight:500;line-height:1.2"]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"tile.mark"}]],"c":[]}]},{"t":["","tile.kind",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showPlanets","c":["\n",{"e":"div","a":[["role","group"],["aria-label","Planetas y nodo norte"],["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:24px"]],"c":["\n",{"for":"planetTiles","as":"tile","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"tile.className"}],["onClick",{"on":"click","w":"tile.pick"}],["aria-pressed",{"w":"tile.pressed"}],["aria-controls","astrology-detail"],["style","display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0;min-height:210px;box-sizing:border-box;padding:16px;border:0;background:#2A1520;color:#F8E6EE;font:inherit;text-align:left;cursor:pointer"]],"c":["\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","margin:0 0 4px;font-size:52px;color:#F2DC8F"]],"c":[{"t":["","tile.glyph",""]}]},"\n",{"e":"span","a":[["style","font-size:22px;font-weight:600;line-height:1;letter-spacing:-.035em"]],"c":[{"t":["","tile.name",""]}]},"\n",{"e":"span","a":[["style","font-size:13px;line-height:1.2"]],"c":[{"t":["","tile.rules",""]}]},"\n",{"e":"span","a":[["style","font-size:13px;line-height:1.2"]],"c":[{"t":["Vuelta completa: ","tile.period",""]}]},"\n",{"e":"span","a":[["style","display:flex;align-items:center;gap:5px;margin-top:auto;padding-top:5px;font-family:'Space Mono',monospace;font-size:11px;line-height:1.25"]],"c":[{"t":["Hoy: ","tile.position",""]},{"if":"tile.retro","c":[{"e":"span","a":[["aria-hidden","true"],["style","padding:1px 4px;background:#F2DC8F;color:#2A1520"]],"c":["R"]},{"e":"span","a":[["class","vh"]],"c":["Retrógrado"]}]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showHouses","c":["\n",{"e":"div","a":[["role","group"],["aria-label","Casas astrológicas"],["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:24px"]],"c":["\n",{"for":"houseTiles","as":"tile","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"tile.className"}],["onClick",{"on":"click","w":"tile.pick"}],["aria-pressed",{"w":"tile.pressed"}],["aria-controls","astrology-detail"],["style","position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0;min-height:210px;box-sizing:border-box;padding:16px;border:1.5px solid #F8E6EE;background:transparent;color:#F8E6EE;font:inherit;text-align:left;cursor:pointer"]],"c":["\n",{"e":"span","a":[["style","font:900 84px/.8 'Big Shoulders Display',sans-serif;color:#E5937F"]],"c":[{"t":["","tile.number",""]}]},"\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","position:absolute;right:16px;top:16px;font-size:22px"]],"c":[{"t":["","tile.sign.glyph",""]}]},"\n",{"e":"span","a":[["style","font-size:18px;font-weight:600;line-height:1.05"]],"c":[{"t":["","tile.title",""]}]},"\n",{"e":"span","a":[["style","font-size:13px;line-height:1.2"]],"c":[{"t":["","tile.keywords",""]}]},"\n",{"e":"span","a":[["style","margin-top:auto;font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase"]],"c":[{"t":["","tile.type",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showAspects","c":["\n",{"e":"div","a":[["role","group"],["aria-label","Aspectos astrológicos"],["style","display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:24px"]],"c":["\n",{"for":"aspectTiles","as":"tile","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"tile.className"}],["onClick",{"on":"click","w":"tile.pick"}],["aria-pressed",{"w":"tile.pressed"}],["aria-controls","astrology-detail"],["style","display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-width:0;min-height:232px;box-sizing:border-box;padding:16px;border:0;background:#2A1520;color:#F8E6EE;font:inherit;text-align:left;cursor:pointer"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","90"],["height","90"],["viewBox","0 0 90 90"],["fill","none"],["style","display:block"]],"c":["\n",{"e":"circle","a":[["cx","45"],["cy","45"],["r","36"],["stroke","#F8E6EE"],["stroke-opacity",".45"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"tile.diagram.path"}],["stroke",{"w":"tile.diagram.color"}],["stroke-width",{"w":"tile.diagram.width"}],["stroke-dasharray",{"w":"tile.diagram.dash"}],["stroke-linecap","round"]],"c":[]},"\n",{"e":"circle","a":[["cx",{"w":"tile.diagram.x1"}],["cy",{"w":"tile.diagram.y1"}],["r","3"],["fill",{"w":"tile.diagram.color"}]],"c":[]},"\n",{"e":"circle","a":[["cx",{"w":"tile.diagram.x2"}],["cy",{"w":"tile.diagram.y2"}],["r","3"],["fill",{"w":"tile.diagram.color"}]],"c":[]},"\n"]},"\n",{"e":"span","a":[["style","display:flex;align-items:center;gap:8px;font-size:22px;font-weight:600;line-height:1"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"tile.icon"}]],"c":[]}]},{"t":["","tile.name","\n"]}]},"\n",{"e":"span","a":[["style","display:flex;align-items:center;gap:8px;font-family:'Space Mono',monospace;font-size:11px"]],"c":["\n",{"e":"span","a":[],"c":[{"t":["","tile.measure",""]}]},"\n",{"e":"span","a":[["style",{"p":["padding:2px 5px;border:1px solid ","tile.natureBorder",";background:","tile.natureBg",";color:","tile.natureFg",""]}]],"c":[{"t":["","tile.nature",""]}]},"\n"]},"\n",{"e":"span","a":[["style","font-size:15px;line-height:1.25"]],"c":[{"t":["","tile.sentence",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showMatrix","c":["\n",{"e":"div","a":[["role","table"],["aria-label","Cruce de elementos y modalidades"],["style","display:grid;gap:8px;margin-top:24px"]],"c":["\n",{"e":"div","a":[["role","row"],["style","display:grid;grid-template-columns:108px repeat(4,minmax(0,1fr));gap:8px"]],"c":["\n",{"e":"div","a":[["role","cell"]],"c":[]},"\n",{"for":"elementHeaders","as":"header","c":["\n",{"e":"div","a":[["role","columnheader"]],"c":["\n",{"e":"button","a":[["type","button"],["class","b-chip"],["onClick",{"on":"click","w":"header.pick"}],["aria-pressed",{"w":"header.pressed"}],["aria-controls","astrology-detail"],["style",{"p":["display:flex;align-items:center;justify-content:center;gap:7px;width:100%;min-height:48px;padding:0 4px;border:1.5px solid #A9C8D8;background:","header.bg",";color:","header.fg",";font:11px 'Space Mono',monospace;letter-spacing:.1em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"header.mark"}]],"c":[]}]},{"t":["","header.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"for":"matrixRows","as":"row","c":["\n",{"e":"div","a":[["role","row"],["style","display:grid;grid-template-columns:108px repeat(4,minmax(0,1fr));gap:8px"]],"c":["\n",{"e":"div","a":[["role","rowheader"]],"c":["\n",{"e":"button","a":[["type","button"],["class","b-chip"],["onClick",{"on":"click","w":"row.pick"}],["aria-pressed",{"w":"row.pressed"}],["aria-controls","astrology-detail"],["style",{"p":["width:100%;min-height:48px;padding:0 4px;border:1.5px solid #A9C8D8;background:","row.bg",";color:","row.fg",";font:11px 'Space Mono',monospace;letter-spacing:.1em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","row.label",""]}]},"\n"]},"\n",{"for":"row.cells","as":"cell","c":["\n",{"e":"div","a":[["role","cell"]],"c":["\n",{"e":"button","a":[["type","button"],["class","b-matrix-cell"],["onClick",{"on":"click","w":"cell.pick"}],["aria-controls","astrology-detail"],["style",{"p":["position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;width:100%;min-height:126px;box-sizing:border-box;padding:10px 4px;border:0;background:#2A1520;color:","cell.fg",";font:600 17px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;inset:0;background:","cell.color",";opacity:","cell.opacity",";transition:opacity .35s cubic-bezier(.2,.8,.2,1)"]}]],"c":[]},"\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","position:relative;font-size:35px"]],"c":[{"t":["","cell.glyph",""]}]},"\n",{"e":"span","a":[["style","position:relative"]],"c":[{"t":["","cell.name",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showWheel","c":["\n  ",{"e":"div","a":[["role","group"],["aria-label","Rueda de los signos y sus casas naturales"],["style","position:relative;width:600px;height:600px;margin:24px auto 0;border-radius:50%;background:#2A1520"]],"c":["\n    ",{"e":"svg","a":[["aria-hidden","true"],["width","600"],["height","600"],["viewBox","0 0 600 600"],["style","position:absolute;inset:0"]],"c":["\n      ",{"e":"path","a":[["d",{"w":"wheel.fireD"}],["fill","#E5937F"],["stroke","#4B2D42"]],"c":[]},"\n      ",{"e":"path","a":[["d",{"w":"wheel.earthD"}],["fill","#C2D1A9"],["stroke","#4B2D42"]],"c":[]},"\n      ",{"e":"path","a":[["d",{"w":"wheel.airD"}],["fill","#F2DC8F"],["stroke","#4B2D42"]],"c":[]},"\n      ",{"e":"path","a":[["d",{"w":"wheel.waterD"}],["fill","#A9C8D8"],["stroke","#4B2D42"]],"c":[]},"\n      ",{"e":"path","a":[["d",{"w":"wheel.ticksD"}],["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".45"]],"c":[]},"\n      ",{"e":"path","a":[["d",{"w":"wheel.cuspsD"}],["fill","none"],["stroke","#F8E6EE"]],"c":[]},"\n      ",{"e":"path","a":[["d",{"w":"wheel.axesD"}],["fill","none"],["stroke","#F8E6EE"],["stroke-width","2"]],"c":[]},"\n      ",{"e":"circle","a":[["cx","300"],["cy","300"],["r","84"],["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".45"]],"c":[]},"\n      ",{"e":"path","a":[["d",{"w":"wheel.highlightD"}],["fill","none"],["stroke","#F8E6EE"],["stroke-width","3"]],"c":[]},"\n    "]},"\n    ",{"e":"span","a":[["aria-hidden","true"],["style","position:absolute;left:58px;top:282px;color:#F8E6EE;font:10px 'Space Mono',monospace;letter-spacing:.14em"]],"c":["ASC"]},"\n    ",{"e":"span","a":[["aria-hidden","true"],["style","position:absolute;left:311px;top:57px;color:#F8E6EE;font:10px 'Space Mono',monospace;letter-spacing:.14em"]],"c":["MC"]},"\n    ",{"for":"wheel.sectors","as":"sector","c":["\n      ",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style",{"p":["position:absolute;left:","sector.zodiac.x","px;top:","sector.zodiac.y","px;transform:translate(-50%,-50%);color:#2A1520;font-size:28px;pointer-events:none"]}]],"c":[{"t":["","sector.glyph",""]}]},"\n      ",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style",{"p":["position:absolute;left:","sector.ruler.x","px;top:","sector.ruler.y","px;transform:translate(-50%,-50%);color:#F2DC8F;font-size:25px;pointer-events:none"]}]],"c":[{"t":["","sector.rulerGlyph",""]}]},"\n      ",{"e":"svg","a":[["aria-hidden","true"],["width","12"],["height","12"],["viewBox","0 0 12 12"],["style",{"p":["position:absolute;left:","sector.modality.x","px;top:","sector.modality.y","px;transform:translate(-50%,-50%);pointer-events:none"]}]],"c":[{"e":"path","a":[["d",{"w":"sector.modalityD"}],["fill","#F8E6EE"]],"c":[]}]},"\n      ",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","sector.house.x","px;top:","sector.house.y","px;transform:translate(-50%,-50%);color:#F8E6EE;font:900 28px/.8 'Big Shoulders Display',sans-serif;pointer-events:none"]}]],"c":[{"t":["","sector.number",""]}]},"\n      ",{"e":"button","a":[["type","button"],["class","b-wheel-target"],["aria-controls","astrology-detail"],["aria-label",{"w":"sector.label"}],["aria-pressed",{"w":"sector.pressed"}],["onClick",{"on":"click","w":"sector.pick"}],["style",{"p":["position:absolute;left:","sector.button.x","px;top:","sector.button.y","px;transform:translate(-50%,-50%);width:64px;height:64px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer"]}]],"c":[]},"\n    "]},"\n  "]},"\n"]},"\n"]},"\n\n",{"e":"aside","a":[["id","astrology-detail"],["aria-label","Ficha de referencia"],["style","align-self:start;min-width:0;margin-top:24px;box-sizing:border-box;padding:24px;background:#F8E6EE;color:#2A1520"]],"c":["\n",{"e":"p","a":[["class","vh"],["role","status"],["aria-live","polite"]],"c":[{"t":["","detail.announcement",""]}]},"\n",{"e":"div","a":[["key",{"w":"detail.key"}],["style","animation:b-ficha .35s cubic-bezier(.2,.8,.2,1);font-size:16px;line-height:1.35"]],"c":["\n",{"if":"detail.showGlyph","c":["\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","display:block;margin-bottom:8px;font-size:80px"]],"c":[{"t":["","detail.glyph",""]}]},"\n"]},"\n",{"if":"showHouses","c":["\n",{"e":"span","a":[["aria-hidden","true"],["style","display:block;margin-bottom:12px;font:900 120px/.8 'Big Shoulders Display',sans-serif;color:#4B2D42"]],"c":[{"t":["","detail.house.number",""]}]},"\n"]},"\n",{"e":"h2","a":[["style","margin:0;font-size:44px;font-weight:400;line-height:.95;letter-spacing:-.05em"]],"c":[{"t":["","detail.title",""]}]},"\n\n",{"if":"showSigns","c":["\n",{"e":"p","a":[["style","margin:8px 0 0;font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase"]],"c":[{"t":["","detail.sign.dates",""]}]},"\n",{"e":"div","a":[["style","display:flex;flex-wrap:wrap;gap:5px;margin-top:14px"]],"c":["\n",{"for":"detail.sign.tags","as":"tag","c":["\n",{"e":"span","a":[["style",{"p":["padding:4px 6px;border:1px solid #2A1520;background:","tag.bg",";font:10px 'Space Mono',monospace;letter-spacing:.07em;text-transform:uppercase"]}]],"c":[{"t":["","tag.label",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 7px;margin:16px 0 0"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:22px"]],"c":[{"t":["","detail.sign.rulerGlyph",""]}]},{"e":"span","a":[],"c":[{"t":["Regente: ","detail.sign.rulerName",""]}]},{"if":"detail.sign.hasTraditional","c":[{"e":"span","a":[["style","display:inline-flex;align-items:baseline;gap:5px"]],"c":["· Tradicional ",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:18px"]],"c":[{"t":["","detail.sign.traditionalGlyph",""]}]},{"t":["","detail.sign.traditionalName",""]}]}]}]},"\n",{"e":"p","a":[["style","margin:8px 0 0;font-weight:600"]],"c":[{"t":["","detail.sign.keywordLine",""]}]},"\n",{"e":"p","a":[["style","margin:18px 0 0"]],"c":[{"e":"strong","a":[["style","display:block;margin-bottom:2px;font-weight:700"]],"c":["Su luz"]},{"t":["","detail.sign.light",""]}]},"\n",{"e":"p","a":[["style","margin:10px 0 0"]],"c":[{"e":"strong","a":[["style","display:block;margin-bottom:2px;font-weight:700"]],"c":["Su sombra"]},{"t":["","detail.sign.shadow",""]}]},"\n"]},"\n\n",{"if":"showPlanets","c":["\n",{"e":"p","a":[["style","margin:12px 0 0;font-size:20px;line-height:1.2;letter-spacing:-.02em"]],"c":[{"t":["","detail.planet.functionLabel",""]}]},"\n",{"e":"p","a":[["style","margin:16px 0 0"]],"c":[{"t":["","detail.planet.rules",""]}]},"\n",{"e":"p","a":[["style","margin:6px 0 0"]],"c":[{"t":["Vuelta completa: ","detail.planet.period",""]}]},"\n",{"e":"p","a":[["style","margin:18px 0 0;padding-top:14px;border-top:1px solid #2A1520"]],"c":[{"e":"strong","a":[],"c":["Hoy:"]},{"t":[" ","detail.planet.position"," · ","detail.planet.motion",""]}]},"\n"]},"\n\n",{"if":"showHouses","c":["\n",{"e":"p","a":[["style","margin:10px 0 0;font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase"]],"c":[{"t":["","detail.house.type",""]}]},"\n",{"e":"p","a":[["style","margin:12px 0 0;font-weight:600"]],"c":[{"t":["","detail.house.keywords",""]}]},"\n",{"e":"p","a":[["style","display:flex;align-items:baseline;gap:7px;margin:10px 0 0"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:22px"]],"c":[{"t":["","detail.sign.glyph",""]}]},{"e":"span","a":[],"c":[{"t":["Signo natural: ","detail.sign.name"," · ","detail.sign.rulerName",""]}]}]},"\n",{"e":"p","a":[["style","margin:14px 0 0"]],"c":[{"t":["","detail.house.reading",""]}]},"\n"]},"\n\n",{"if":"showAspects","c":["\n",{"e":"p","a":[["style","display:flex;align-items:center;gap:8px;margin:12px 0 0;font:11px 'Space Mono',monospace"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"detail.aspect.icon"}]],"c":[]}]},{"t":["\n","detail.aspect.measure","\n"]},{"e":"span","a":[["style",{"p":["padding:2px 5px;border:1px solid #2A1520;background:","detail.aspect.natureBg",""]}]],"c":[{"t":["","detail.aspect.nature",""]}]},"\n"]},"\n",{"e":"p","a":[["style","margin:16px 0 0"]],"c":[{"t":["","detail.aspect.sentence",""]}]},"\n",{"e":"p","a":[["style","margin:10px 0 0;font-weight:600"]],"c":[{"t":["","detail.aspect.example",""]}]},"\n"]},"\n\n",{"if":"showMatrix","c":["\n",{"e":"p","a":[["style","margin:14px 0 0"]],"c":[{"t":["","detail.matrix.text",""]}]},"\n",{"if":"detail.matrix.hasSuit","c":["\n",{"e":"p","a":[["style","margin:10px 0 0;font-weight:600"]],"c":[{"t":["","detail.matrix.suitLine",""]}]},"\n"]},"\n",{"e":"ul","a":[["aria-label","Signos y sus arcanos"],["style","display:grid;gap:5px;margin:16px 0 0;padding:0;list-style:none"]],"c":["\n",{"for":"detail.matrix.signs","as":"sign","c":["\n",{"e":"li","a":[],"c":[{"e":"button","a":[["type","button"],["class","b-card"],["onClick",{"on":"click","w":"sign.pick"}],["style","display:flex;align-items:center;gap:7px;width:100%;min-height:36px;padding:4px 0;border:0;border-bottom:1px solid rgba(42,21,32,.3);background:transparent;color:#2A1520;font:inherit;text-align:left;cursor:pointer"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:21px"]],"c":[{"t":["","sign.glyph",""]}]},{"e":"strong","a":[["style","font-weight:600"]],"c":[{"t":["","sign.name",""]}]},{"e":"span","a":[["style","margin-left:auto;text-align:right;font-size:13px"]],"c":[{"t":["","sign.card.caption",""]}]}]}]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showWheel","c":["\n",{"e":"p","a":[["style","display:flex;align-items:baseline;gap:7px;margin:12px 0 0;font-size:18px;font-weight:600"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:24px"]],"c":[{"t":["","detail.sign.rulerGlyph",""]}]},{"t":["Regente: ","detail.sign.rulerName",""]}]},"\n",{"e":"p","a":[["style","margin:12px 0 0"]],"c":[{"t":["","detail.wheelSentence",""]}]},"\n"]},"\n\n",{"if":"detail.hasCard","c":["\n",{"e":"div","a":[["style","margin-top:20px;padding-top:16px;border-top:1px solid #2A1520"]],"c":["\n",{"e":"a","a":[["href","#tarot-biblioteca"],["class","b-card"],["style","display:grid;grid-template-columns:110px minmax(0,1fr);align-items:center;gap:14px;color:#2A1520;text-decoration:none"]],"c":["\n",{"e":"img","a":[["src",{"w":"detail.card.img"}],["alt",""],["width","110"],["style","display:block;width:110px;height:auto;aspect-ratio:1/1.72;object-fit:cover;border-radius:4px;box-shadow:0 18px 34px rgba(20,8,16,.45)"]],"c":[]},"\n",{"e":"span","a":[["style","display:grid;gap:6px"]],"c":[{"e":"span","a":[["style","font:10px 'Space Mono',monospace;letter-spacing:.13em;text-transform:uppercase"]],"c":[{"t":["","detail.card.label",""]}]},{"e":"span","a":[["style","font-size:18px;font-weight:600;line-height:1.15"]],"c":[{"t":["","detail.card.caption",""]}]}]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"detail.hasSky","c":["\n",{"e":"div","a":[["aria-live","polite"],["style","margin-top:20px;padding-top:14px;border-top:1px solid #2A1520"]],"c":["\n",{"e":"p","a":[["style","margin:0;font-weight:600"]],"c":[{"t":["","detail.sky.label",""]}]},"\n",{"if":"detail.sky.hasBodies","c":["\n",{"e":"ul","a":[["style","display:grid;gap:5px;margin:8px 0 0;padding:0;list-style:none"]],"c":["\n",{"for":"detail.sky.bodies","as":"body","c":["\n",{"e":"li","a":[["style","display:flex;align-items:baseline;gap:7px;font-size:14px"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","min-width:23px;font-size:22px"]],"c":[{"t":["","body.glyph",""]}]},{"t":["","body.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"detail.sky.hasPairs","c":["\n",{"e":"ul","a":[["style","display:grid;gap:4px;margin:8px 0 0;padding:0;list-style:none;font-size:14px"]],"c":["\n",{"for":"detail.sky.pairs","as":"pair","c":["\n",{"e":"li","a":[],"c":[{"t":["","pair.label",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]}]},{"w":390,"h":844,"mobile":true,"css":":host{all:initial;display:block;-webkit-font-smoothing:antialiased}\n.ab-root{background:none!important}.ab-root>.grain{display:none!important}\n:host{margin:0;background:#4B2D42}\na{color:#F8E6EE}\n.grain{position:absolute;inset:0;pointer-events:none;background-image:url(img/grain.svg);mix-blend-mode:overlay;opacity:.55}\n.glyph{font-family:'Noto Sans Symbols','Apple Symbols','Segoe UI Symbol',sans-serif;font-variant-emoji:text;font-weight:700;line-height:1;font-style:normal}\n.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.b-chip{transition:background-color .3s cubic-bezier(.2,.8,.2,1),color .3s cubic-bezier(.2,.8,.2,1)}\n.b-tile{transition:translate .3s cubic-bezier(.2,.8,.2,1)}\n.b-tile:active{translate:0 2px}\n.b-selected-ink{outline:3px solid #2A1520;outline-offset:-5px}\n.b-selected-light{outline:3px solid #F8E6EE;outline-offset:-5px}\n@media (hover:hover){.b-nav:hover{background-color:rgba(248,230,238,.12)}\n.b-chip[aria-pressed=\"false\"]:hover{background-color:rgba(169,200,216,.25)!important}\n.b-matrix-cell:hover{outline:2px solid #F8E6EE;outline-offset:-2px}\n.b-wheel-target:hover{background-color:rgba(248,230,238,.12)!important}\n}\n:focus-visible{outline:2px solid #F2DC8F;outline-offset:3px}\n.b-card:focus-visible{outline-color:#2A1520}\n.nav-dark:focus-visible{outline-offset:-3px}\n.lbl{display:block;font:11px/1.25 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase}\n@keyframes b-ficha{from{opacity:.76;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}\n}\n","tpl":[{"e":"div","a":[["class","ab-root"],["style","position:relative;width:390px;overflow:clip;display:flex;flex-direction:column;background:#4B2D42;color:#F8E6EE;font-family:'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"div","a":[["class","grain"]],"c":[]},"\n",{"e":"main","a":[["style","position:relative;flex:1 0 auto;padding:16px 18px 30px"]],"c":["\n",{"e":"h1","a":[["class","vh"]],"c":["Biblioteca de astrología"]},"\n",{"e":"p","a":[["aria-hidden","true"],["style","margin:0;font:900 80px/.8 'Big Shoulders Display','Arial Narrow',sans-serif;color:#E5937F;white-space:nowrap"]],"c":[{"t":["","word.text",""]}]},"\n",{"e":"p","a":[["style","margin:14px 0 0;font-size:18px;font-weight:400;line-height:1.15;letter-spacing:-.03em"]],"c":["Signos, planetas, casas y aspectos: lo necesario para leer una carta, y cómo se cruzan con el tarot."]},"\n",{"e":"div","a":[["role","group"],["aria-label","Temas de la biblioteca"],["style","display:flex;flex-wrap:wrap;gap:6px;margin-top:16px"]],"c":["\n",{"for":"tabs","as":"chip","c":["\n",{"e":"button","a":[["type","button"],["class","b-chip"],["onClick",{"on":"click","w":"chip.pick"}],["aria-pressed",{"w":"chip.pressed"}],["style",{"p":["min-height:44px;padding:0 12px;border:1.5px solid #A9C8D8;background:","chip.bg",";color:","chip.fg",";font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","chip.label",""]}]},"\n"]},"\n"]},"\n\n",{"if":"showSigns","c":["\n",{"e":"div","a":[["role","group"],["aria-label","Signos del zodiaco"],["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:16px"]],"c":["\n",{"for":"signTiles","as":"tile","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"tile.className"}],["onClick",{"on":"click","w":"tile.pick"}],["aria-pressed",{"w":"tile.pressed"}],["aria-controls","astrology-detail"],["style",{"p":["position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;min-width:0;min-height:88px;box-sizing:border-box;padding:10px;border:0;background:","tile.color",";color:#2A1520;font:inherit;text-align:left;cursor:pointer"]}]],"c":["\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:30px"]],"c":[{"t":["","tile.glyph",""]}]},"\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","position:absolute;right:9px;top:10px;font-size:13px"]],"c":[{"t":["","tile.rulerGlyph",""]}]},"\n",{"e":"span","a":[["style","font-size:13px;font-weight:600;line-height:1.05;letter-spacing:-.02em"]],"c":[{"t":["","tile.name",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showPlanets","c":["\n",{"e":"div","a":[["role","group"],["aria-label","Planetas y nodo norte"],["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:16px"]],"c":["\n",{"for":"planetTiles","as":"tile","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"tile.className"}],["onClick",{"on":"click","w":"tile.pick"}],["aria-pressed",{"w":"tile.pressed"}],["aria-controls","astrology-detail"],["style","position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;min-width:0;min-height:88px;box-sizing:border-box;padding:10px;border:0;background:#2A1520;color:#F8E6EE;font:inherit;text-align:left;cursor:pointer"]],"c":["\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:28px;color:#F2DC8F"]],"c":[{"t":["","tile.glyph",""]}]},"\n",{"if":"tile.retro","c":[{"e":"span","a":[["aria-hidden","true"],["style","position:absolute;right:8px;top:9px;padding:1px 4px;background:#F2DC8F;color:#2A1520;font:10px 'Space Mono',monospace"]],"c":["R"]},{"e":"span","a":[["class","vh"]],"c":["Retrógrado"]}]},"\n",{"e":"span","a":[["style","font-size:13px;font-weight:600;line-height:1.05;letter-spacing:-.02em"]],"c":[{"t":["","tile.name",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showHouses","c":["\n",{"e":"div","a":[["role","group"],["aria-label","Casas astrológicas"],["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:16px"]],"c":["\n",{"for":"houseTiles","as":"tile","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"tile.className"}],["onClick",{"on":"click","w":"tile.pick"}],["aria-pressed",{"w":"tile.pressed"}],["aria-controls","astrology-detail"],["style","position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;min-width:0;min-height:88px;box-sizing:border-box;padding:10px;border:1.5px solid #F8E6EE;background:transparent;color:#F8E6EE;font:inherit;text-align:left;cursor:pointer"]],"c":["\n",{"e":"span","a":[["style","font:900 44px/.8 'Big Shoulders Display',sans-serif;color:#E5937F"]],"c":[{"e":"span","a":[["class","vh"]],"c":["Casa "]},{"t":["","tile.number",""]}]},"\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","position:absolute;right:9px;top:10px;font-size:15px"]],"c":[{"t":["","tile.sign.glyph",""]}]},"\n",{"e":"span","a":[["style","font-family:'Space Mono',monospace;font-size:9px;letter-spacing:.08em;text-transform:uppercase"]],"c":[{"t":["","tile.type",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showAspects","c":["\n",{"e":"div","a":[["role","group"],["aria-label","Aspectos astrológicos"],["style","display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:16px"]],"c":["\n",{"for":"aspectTiles","as":"tile","c":["\n",{"e":"button","a":[["type","button"],["class",{"w":"tile.className"}],["onClick",{"on":"click","w":"tile.pick"}],["aria-pressed",{"w":"tile.pressed"}],["aria-controls","astrology-detail"],["style","display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;min-height:124px;box-sizing:border-box;padding:10px;border:0;background:#2A1520;color:#F8E6EE;font:inherit;text-align:left;cursor:pointer"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","54"],["height","54"],["viewBox","0 0 90 90"],["fill","none"],["style","display:block"]],"c":["\n",{"e":"circle","a":[["cx","45"],["cy","45"],["r","36"],["stroke","#F8E6EE"],["stroke-opacity",".45"],["stroke-width","1.5"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"tile.diagram.path"}],["stroke",{"w":"tile.diagram.color"}],["stroke-dasharray",{"w":"tile.diagram.dash"}],["style",{"p":["stroke-width:calc(","tile.diagram.width","px * 1.5)"]}],["stroke-linecap","round"]],"c":[]},"\n",{"e":"circle","a":[["cx",{"w":"tile.diagram.x1"}],["cy",{"w":"tile.diagram.y1"}],["r","4.5"],["fill",{"w":"tile.diagram.color"}]],"c":[]},"\n",{"e":"circle","a":[["cx",{"w":"tile.diagram.x2"}],["cy",{"w":"tile.diagram.y2"}],["r","4.5"],["fill",{"w":"tile.diagram.color"}]],"c":[]},"\n"]},"\n",{"e":"span","a":[["style","font-size:15px;font-weight:600;line-height:1.05;letter-spacing:-.02em"]],"c":[{"t":["","tile.name",""]}]},"\n",{"e":"span","a":[["style","margin-top:auto;font-family:'Space Mono',monospace;font-size:9.5px;letter-spacing:-.03em;white-space:nowrap"]],"c":[{"t":["","tile.measure",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showMatrix","c":["\n",{"e":"div","a":[["role","table"],["aria-label","Cruce de elementos y modalidades"],["style","display:grid;gap:10px;margin-top:16px"]],"c":["\n",{"e":"div","a":[["role","row"],["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px"]],"c":["\n",{"e":"div","a":[["role","cell"],["class","vh"]],"c":[]},"\n",{"for":"elementHeaders","as":"header","c":["\n",{"e":"div","a":[["role","columnheader"]],"c":["\n",{"e":"button","a":[["type","button"],["class","b-chip"],["onClick",{"on":"click","w":"header.pick"}],["aria-pressed",{"w":"header.pressed"}],["aria-controls","astrology-detail"],["style",{"p":["display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;width:100%;min-height:50px;padding:0 2px;border:1.5px solid #A9C8D8;background:","header.bg",";color:","header.fg",";font:10px 'Space Mono',monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"e":"svg","a":[["aria-hidden","true"],["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"header.mark"}]],"c":[]}]},{"t":["","header.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"for":"matrixRows","as":"row","c":["\n",{"e":"div","a":[["role","row"],["style","display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px"]],"c":["\n",{"e":"div","a":[["role","rowheader"],["style","grid-column:1 / -1"]],"c":["\n",{"e":"button","a":[["type","button"],["class","b-chip"],["onClick",{"on":"click","w":"row.pick"}],["aria-pressed",{"w":"row.pressed"}],["aria-controls","astrology-detail"],["style",{"p":["display:flex;align-items:center;width:100%;min-height:44px;padding:0 12px;border:1.5px solid #A9C8D8;background:","row.bg",";color:","row.fg",";font:11px 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase;cursor:pointer"]}]],"c":[{"t":["","row.label",""]}]},"\n"]},"\n",{"for":"row.cells","as":"cell","c":["\n",{"e":"div","a":[["role","cell"]],"c":["\n",{"e":"button","a":[["type","button"],["class","b-matrix-cell"],["onClick",{"on":"click","w":"cell.pick"}],["aria-controls","astrology-detail"],["style",{"p":["position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;width:100%;min-height:70px;box-sizing:border-box;padding:6px 2px;border:0;background:#2A1520;color:","cell.fg",";font:600 12px 'Inter Tight',system-ui,sans-serif;letter-spacing:-.02em;cursor:pointer"]}]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;inset:0;background:","cell.color",";opacity:","cell.opacity",";transition:opacity .35s cubic-bezier(.2,.8,.2,1)"]}]],"c":[]},"\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","position:relative;font-size:28px"]],"c":[{"t":["","cell.glyph",""]}]},"\n",{"e":"span","a":[["style","position:relative"]],"c":[{"t":["","cell.name",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showWheel","c":["\n",{"e":"div","a":[["style","position:relative;width:354px;height:354px;margin-top:16px"]],"c":["\n",{"e":"div","a":[["role","group"],["aria-label","Rueda de los signos y sus casas naturales"],["style","position:absolute;left:0;top:0;width:600px;height:600px;border-radius:50%;background:#2A1520;transform:scale(.59);transform-origin:0 0"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","600"],["height","600"],["viewBox","0 0 600 600"],["style","position:absolute;inset:0"]],"c":["\n",{"e":"path","a":[["d",{"w":"wheel.fireD"}],["fill","#E5937F"],["stroke","#4B2D42"],["stroke-width","1.6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.earthD"}],["fill","#C2D1A9"],["stroke","#4B2D42"],["stroke-width","1.6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.airD"}],["fill","#F2DC8F"],["stroke","#4B2D42"],["stroke-width","1.6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.waterD"}],["fill","#A9C8D8"],["stroke","#4B2D42"],["stroke-width","1.6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.ticksD"}],["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".45"],["stroke-width","1.6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.cuspsD"}],["fill","none"],["stroke","#F8E6EE"],["stroke-width","1.6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.axesD"}],["fill","none"],["stroke","#F8E6EE"],["stroke-width","3.2"]],"c":[]},"\n",{"e":"circle","a":[["cx","300"],["cy","300"],["r","84"],["fill","none"],["stroke","#F8E6EE"],["stroke-opacity",".45"],["stroke-width","1.6"]],"c":[]},"\n",{"e":"path","a":[["d",{"w":"wheel.highlightD"}],["fill","none"],["stroke","#F8E6EE"],["stroke-width","5"]],"c":[]},"\n"]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","position:absolute;left:56px;top:275px;color:#F8E6EE;font:17px 'Space Mono',monospace;letter-spacing:.1em;pointer-events:none"]],"c":["ASC"]},"\n",{"e":"span","a":[["aria-hidden","true"],["style","position:absolute;left:309px;top:52px;color:#F8E6EE;font:17px 'Space Mono',monospace;letter-spacing:.1em;pointer-events:none"]],"c":["MC"]},"\n",{"for":"wheel.sectors","as":"sector","c":["\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style",{"p":["position:absolute;left:","sector.zodiac.x","px;top:","sector.zodiac.y","px;transform:translate(-50%,-50%);color:#2A1520;font-size:38px;pointer-events:none"]}]],"c":[{"t":["","sector.glyph",""]}]},"\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style",{"p":["position:absolute;left:","sector.ruler.x","px;top:","sector.ruler.y","px;transform:translate(-50%,-50%);color:#F2DC8F;font-size:36px;pointer-events:none"]}]],"c":[{"t":["","sector.rulerGlyph",""]}]},"\n",{"e":"svg","a":[["aria-hidden","true"],["width","18"],["height","18"],["viewBox","0 0 12 12"],["style",{"p":["position:absolute;left:","sector.modality.x","px;top:","sector.modality.y","px;transform:translate(-50%,-50%);pointer-events:none"]}]],"c":[{"e":"path","a":[["d",{"w":"sector.modalityD"}],["fill","#F8E6EE"]],"c":[]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["position:absolute;left:","sector.house.x","px;top:","sector.house.y","px;transform:translate(-50%,-50%);color:#F8E6EE;font:900 40px/.8 'Big Shoulders Display',sans-serif;pointer-events:none"]}]],"c":[{"t":["","sector.number",""]}]},"\n",{"e":"span","a":[["aria-hidden","true"],["onClick",{"on":"click","w":"sector.pick"}],["style",{"p":["position:absolute;left:calc(300px + (","sector.button.x","px - 300px) * 1.1207);top:calc(300px + (","sector.button.y","px - 300px) * 1.1207);width:210px;height:161px;transform:translate(-50%,-50%) rotate(atan2(calc(","sector.button.y"," - 300), calc(","sector.button.x"," - 300)));clip-path:polygon(0 35%,100% 0,100% 100%,0 65%);cursor:pointer"]}]],"c":[]},"\n",{"e":"button","a":[["type","button"],["class","b-wheel-target"],["aria-controls","astrology-detail"],["aria-label",{"w":"sector.label"}],["aria-pressed",{"w":"sector.pressed"}],["onClick",{"on":"click","w":"sector.pick"}],["style",{"p":["position:absolute;left:","sector.button.x","px;top:","sector.button.y","px;transform:translate(-50%,-50%);width:84px;height:84px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer"]}]],"c":[]},"\n"]},"\n"]},"\n"]},"\n"]},"\n\n",{"e":"section","a":[["id","astrology-detail"],["aria-label","Ficha de referencia"],["style","margin-top:20px;box-sizing:border-box;padding:20px 18px 22px;background:#F8E6EE;color:#2A1520"]],"c":["\n",{"e":"p","a":[["class","vh"],["role","status"],["aria-live","polite"]],"c":[{"t":["","detail.announcement",""]}]},"\n",{"e":"div","a":[["key",{"w":"detail.key"}],["style","animation:b-ficha .35s cubic-bezier(.2,.8,.2,1);font-size:16px;line-height:1.4"]],"c":["\n",{"if":"detail.showGlyph","c":["\n",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","display:block;margin-bottom:8px;font-size:60px"]],"c":[{"t":["","detail.glyph",""]}]},"\n"]},"\n",{"if":"showHouses","c":["\n",{"e":"span","a":[["aria-hidden","true"],["style","display:block;margin-bottom:10px;font:900 96px/.8 'Big Shoulders Display',sans-serif;color:#4B2D42"]],"c":[{"t":["","detail.house.number",""]}]},"\n"]},"\n",{"e":"h2","a":[["style","margin:0;font-size:36px;font-weight:400;line-height:.98;letter-spacing:-.05em"]],"c":[{"t":["","detail.title",""]}]},"\n\n",{"if":"showSigns","c":["\n",{"e":"p","a":[["style","margin:8px 0 0;font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase"]],"c":[{"t":["","detail.sign.dates",""]}]},"\n",{"e":"div","a":[["style","display:flex;flex-wrap:wrap;gap:5px;margin-top:12px"]],"c":["\n",{"for":"detail.sign.tags","as":"tag","c":["\n",{"e":"span","a":[["style",{"p":["padding:4px 6px;border:1px solid #2A1520;background:","tag.bg",";font:10px 'Space Mono',monospace;letter-spacing:.07em;text-transform:uppercase"]}]],"c":[{"t":["","tag.label",""]}]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 7px;margin:14px 0 0"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:22px"]],"c":[{"t":["","detail.sign.rulerGlyph",""]}]},{"e":"span","a":[],"c":[{"t":["Regente: ","detail.sign.rulerName",""]}]},{"if":"detail.sign.hasTraditional","c":[{"e":"span","a":[["style","display:inline-flex;align-items:baseline;gap:5px"]],"c":["· Tradicional ",{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:18px"]],"c":[{"t":["","detail.sign.traditionalGlyph",""]}]},{"t":["","detail.sign.traditionalName",""]}]}]}]},"\n",{"e":"p","a":[["style","margin:8px 0 0;font-weight:600"]],"c":[{"t":["","detail.sign.keywordLine",""]}]},"\n",{"e":"p","a":[["style","margin:16px 0 0"]],"c":[{"e":"strong","a":[["style","display:block;margin-bottom:2px;font-weight:700"]],"c":["Su luz"]},{"t":["","detail.sign.light",""]}]},"\n",{"e":"p","a":[["style","margin:10px 0 0"]],"c":[{"e":"strong","a":[["style","display:block;margin-bottom:2px;font-weight:700"]],"c":["Su sombra"]},{"t":["","detail.sign.shadow",""]}]},"\n"]},"\n\n",{"if":"showPlanets","c":["\n",{"e":"p","a":[["style","margin:12px 0 0;font-size:19px;line-height:1.2;letter-spacing:-.02em"]],"c":[{"t":["","detail.planet.functionLabel",""]}]},"\n",{"e":"p","a":[["style","margin:14px 0 0"]],"c":[{"t":["","detail.planet.rules",""]}]},"\n",{"e":"p","a":[["style","margin:6px 0 0"]],"c":[{"t":["Vuelta completa: ","detail.planet.period",""]}]},"\n",{"e":"p","a":[["style","margin:16px 0 0;padding-top:12px;border-top:1px solid #2A1520"]],"c":[{"e":"strong","a":[],"c":["Hoy:"]},{"t":[" ","detail.planet.position"," · ","detail.planet.motion",""]}]},"\n"]},"\n\n",{"if":"showHouses","c":["\n",{"e":"p","a":[["style","margin:10px 0 0;font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase"]],"c":[{"t":["","detail.house.type",""]}]},"\n",{"e":"p","a":[["style","margin:12px 0 0;font-weight:600"]],"c":[{"t":["","detail.house.keywords",""]}]},"\n",{"e":"p","a":[["style","display:flex;align-items:baseline;gap:7px;margin:10px 0 0"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:22px"]],"c":[{"t":["","detail.sign.glyph",""]}]},{"e":"span","a":[],"c":[{"t":["Signo natural: ","detail.sign.name"," · ","detail.sign.rulerName",""]}]}]},"\n",{"e":"p","a":[["style","margin:14px 0 0"]],"c":[{"t":["","detail.house.reading",""]}]},"\n"]},"\n\n",{"if":"showAspects","c":["\n",{"e":"p","a":[["style","display:flex;align-items:center;gap:8px;margin:12px 0 0;font:11px 'Space Mono',monospace"]],"c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 14 14"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d",{"w":"detail.aspect.icon"}]],"c":[]}]},{"t":["\n","detail.aspect.measure","\n"]},{"e":"span","a":[["style",{"p":["padding:2px 5px;border:1px solid #2A1520;background:","detail.aspect.natureBg",""]}]],"c":[{"t":["","detail.aspect.nature",""]}]},"\n"]},"\n",{"e":"p","a":[["style","margin:14px 0 0"]],"c":[{"t":["","detail.aspect.sentence",""]}]},"\n",{"e":"p","a":[["style","margin:10px 0 0;font-weight:600"]],"c":[{"t":["","detail.aspect.example",""]}]},"\n"]},"\n\n",{"if":"showMatrix","c":["\n",{"e":"p","a":[["style","margin:14px 0 0"]],"c":[{"t":["","detail.matrix.text",""]}]},"\n",{"if":"detail.matrix.hasSuit","c":["\n",{"e":"p","a":[["style","margin:10px 0 0;font-weight:600"]],"c":[{"t":["","detail.matrix.suitLine",""]}]},"\n"]},"\n",{"e":"ul","a":[["aria-label","Signos y sus arcanos"],["style","display:grid;gap:2px;margin:14px 0 0;padding:0;list-style:none"]],"c":["\n",{"for":"detail.matrix.signs","as":"sign","c":["\n",{"e":"li","a":[],"c":[{"e":"button","a":[["type","button"],["class","b-card"],["onClick",{"on":"click","w":"sign.pick"}],["style","display:flex;align-items:center;gap:8px;width:100%;min-height:44px;padding:4px 0;border:0;border-bottom:1px solid rgba(42,21,32,.3);background:transparent;color:#2A1520;font:inherit;text-align:left;cursor:pointer"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:21px"]],"c":[{"t":["","sign.glyph",""]}]},{"e":"strong","a":[["style","font-weight:600"]],"c":[{"t":["","sign.name",""]}]},{"e":"span","a":[["style","margin-left:auto;text-align:right;font-size:13px"]],"c":[{"t":["","sign.card.caption",""]}]}]}]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"showWheel","c":["\n",{"e":"p","a":[["style","display:flex;align-items:baseline;gap:7px;margin:12px 0 0;font-size:18px;font-weight:600"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","font-size:24px"]],"c":[{"t":["","detail.sign.rulerGlyph",""]}]},{"t":["Regente: ","detail.sign.rulerName",""]}]},"\n",{"e":"p","a":[["style","margin:12px 0 0"]],"c":[{"t":["","detail.wheelSentence",""]}]},"\n"]},"\n\n",{"if":"detail.hasCard","c":["\n",{"e":"div","a":[["style","margin-top:18px;padding-top:16px;border-top:1px solid #2A1520"]],"c":["\n",{"e":"a","a":[["href","#tarot-biblioteca"],["class","b-card"],["style","display:grid;grid-template-columns:88px minmax(0,1fr);align-items:center;gap:14px;color:#2A1520;text-decoration:none"]],"c":["\n",{"e":"img","a":[["src",{"w":"detail.card.img"}],["alt",""],["width","88"],["style","display:block;width:88px;height:auto;aspect-ratio:1/1.72;object-fit:cover;border-radius:4px;box-shadow:0 14px 28px rgba(20,8,16,.4)"]],"c":[]},"\n",{"e":"span","a":[["style","display:grid;gap:6px"]],"c":[{"e":"span","a":[["style","font:10px 'Space Mono',monospace;letter-spacing:.13em;text-transform:uppercase"]],"c":[{"t":["","detail.card.label",""]}]},{"e":"span","a":[["style","font-size:18px;font-weight:600;line-height:1.15"]],"c":[{"t":["","detail.card.caption",""]}]}]},"\n"]},"\n"]},"\n"]},"\n\n",{"if":"detail.hasSky","c":["\n",{"e":"div","a":[["aria-live","polite"],["style","margin-top:18px;padding-top:14px;border-top:1px solid #2A1520"]],"c":["\n",{"e":"p","a":[["style","margin:0;font-weight:600"]],"c":[{"t":["","detail.sky.label",""]}]},"\n",{"if":"detail.sky.hasBodies","c":["\n",{"e":"ul","a":[["style","display:grid;gap:5px;margin:8px 0 0;padding:0;list-style:none"]],"c":["\n",{"for":"detail.sky.bodies","as":"body","c":["\n",{"e":"li","a":[["style","display:flex;align-items:baseline;gap:7px;font-size:14px"]],"c":[{"e":"span","a":[["class","glyph"],["aria-hidden","true"],["style","min-width:23px;font-size:22px"]],"c":[{"t":["","body.glyph",""]}]},{"t":["","body.label",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"if":"detail.sky.hasPairs","c":["\n",{"e":"ul","a":[["style","display:grid;gap:4px;margin:8px 0 0;padding:0;list-style:none;font-size:14px"]],"c":["\n",{"for":"detail.sky.pairs","as":"pair","c":["\n",{"e":"li","a":[],"c":[{"t":["","pair.label",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]}]}]}, {
  Logic: Component
});
})();

ASTRO_BOARDS["aprender"] = (function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { lesson: 1, q: 0, answers: [], done: {} };
  }

  static makeAstroEngine() { return makeAstro(); }

  art(t) { return /^(Sol|Nodo)\b/.test(t) ? 'el ' + t : /^Luna\b/.test(t) ? 'la ' + t : t; }
  Art(t) { const s = this.art(t); return s.charAt(0).toUpperCase() + s.slice(1); }

  astro() {
    if (!this._astro) this._astro = Component.makeAstroEngine();
    return this._astro;
  }

  tarotCards() {
    const cards = {
      aries: ['IV', 'El Emperador', 'img/m04.jpg'],
      tauro: ['V', 'El Hierofante', 'img/m05.jpg'],
      geminis: ['VI', 'Los Enamorados', 'img/m06.jpg'],
      cancer: ['VII', 'El Carro', 'img/m07.jpg'],
      leo: ['VIII', 'La Fuerza', 'img/m08.jpg'],
      virgo: ['IX', 'El Ermitaño', 'img/m09.jpg'],
      libra: ['XI', 'La Justicia', 'img/m11.jpg'],
      escorpio: ['XIII', 'La Muerte', 'img/m13.jpg'],
      sagitario: ['XIV', 'La Templanza', 'img/m14.jpg'],
      capricornio: ['XV', 'El Diablo', 'img/m15.jpg'],
      acuario: ['XVII', 'La Estrella', 'img/m17.jpg'],
      piscis: ['XVIII', 'La Luna', 'img/m18.jpg'],
      sun: ['XIX', 'El Sol', 'img/m19.jpg'],
      moon: ['II', 'La Sacerdotisa', 'img/m02.jpg'],
      mercury: ['I', 'El Mago', 'img/m01.jpg'],
      venus: ['III', 'La Emperatriz', 'img/m03.jpg'],
      mars: ['XVI', 'La Torre', 'img/m16.jpg'],
      jupiter: ['X', 'La Rueda de la Fortuna', 'img/m10.jpg'],
      saturn: ['XXI', 'El Mundo', 'img/m21.jpg'],
      uranus: ['0', 'El Loco', 'img/m00.jpg'],
      neptune: ['XII', 'El Colgado', 'img/m12.jpg'],
      pluto: ['XX', 'El Juicio', 'img/m20.jpg']
    };
    return Object.fromEntries(Object.entries(cards).map(([id, [number, name, image]]) =>
      [id, { number, name, image: '' + image }]));
  }

  houseTopics() {
    return [
      ['la identidad y el cuerpo', 'cómo empiezas las cosas'],
      ['el dinero y lo que valoras', 'los recursos propios'],
      ['la comunicación y el entorno cercano', 'hermanos, vecinos y estudios básicos'],
      ['el hogar y las raíces', 'la familia y lo íntimo'],
      ['la creatividad y el placer', 'el romance, el juego y los hijos'],
      ['la rutina y la salud', 'el trabajo diario y los hábitos'],
      ['la pareja y los socios', 'los acuerdos con otras personas'],
      ['la intimidad y las crisis', 'lo compartido y las herencias'],
      ['los viajes y las creencias', 'los estudios superiores y la filosofía'],
      ['la vocación y la imagen pública', 'la carrera y la reputación'],
      ['las amistades y los proyectos', 'los grupos y el futuro'],
      ['lo oculto y el descanso', 'el inconsciente y el retiro']
    ].map(([area, keywords], index) => ({
      area: { name: area }, number: { name: String(index + 1) },
      explanation: 'La casa ' + (index + 1) + ' abarca ' + area + '. Sus temas incluyen ' + keywords + '.'
    }));
  }

  glyphDescriptions() {
    return {
      aries: 'Dos cuernos curvos unidos en la base',
      tauro: 'Un círculo coronado por dos cuernos',
      geminis: 'Dos trazos verticales unidos por curvas arriba y abajo',
      cancer: 'Dos curvas enfrentadas, cada una con un círculo',
      leo: 'Un círculo pequeño unido a una curva de cola larga',
      virgo: 'Una eme cuyo extremo se curva hacia dentro',
      libra: 'Dos líneas horizontales, la de arriba con un arco',
      escorpio: 'Una eme cuyo último trazo acaba en una flecha',
      sagitario: 'Una flecha diagonal atravesada por una raya',
      capricornio: 'Un trazo angular unido a una curva con un lazo',
      acuario: 'Dos líneas quebradas paralelas',
      piscis: 'Dos arcos enfrentados unidos por una línea horizontal',
      sun: 'Un círculo con un punto en el centro',
      moon: 'Una media luna',
      mercury: 'Un círculo con cuernos arriba y una cruz abajo',
      venus: 'Un círculo con una cruz debajo',
      mars: 'Un círculo con una flecha hacia arriba y a la derecha',
      jupiter: 'Una curva unida a un trazo en forma de cuatro',
      saturn: 'Una cruz con una curva que baja hacia la derecha',
      uranus: 'Una hache estilizada con un círculo debajo',
      neptune: 'Un tridente con una cruz en el mango',
      pluto: 'Un monograma con una pe y una ele'
    };
  }

  question(prompt, stimulus, answer, choices, explanation, display = {}) {
    return { prompt, stimulus, answer, choices, explanation, kind: 'word', ...display };
  }

  lessonData() {
    if (this._lessons) return this._lessons;

    const { SIGNS, BODIES, ASPECTS } = this.astro();
    const cards = this.tarotCards();
    const glyphLabels = this.glyphDescriptions();
    const elementById = {
      fuego: { name: 'Fuego', suit: 'Bastos', color: '#E5937F', mark: 'M6 1.5L11 10.5H1Z' },
      tierra: { name: 'Tierra', suit: 'Oros', color: '#C2D1A9', mark: 'M1 1.5h10L6 10.5ZM3.2 5h5.6' },
      aire: { name: 'Aire', suit: 'Espadas', color: '#F2DC8F', mark: 'M6 1.5L11 10.5H1ZM2.8 7h6.4' },
      agua: { name: 'Agua', suit: 'Copas', color: '#A9C8D8', mark: 'M1 1.5h10L6 10.5Z' }
    };
    const elements = Object.values(elementById);
    const modalities = [...new Set(SIGNS.map(sign => sign.modality))].map(name => ({ name }));
    const bodies = new Map(BODIES.map(body => [body.id, body]));
    const planets = BODIES.filter(body => cards[body.id]);
    const glyphOptions = SIGNS.map(sign => ({ name: sign.glyph, aria: glyphLabels[sign.id] }));
    const houses = this.houseTopics();
    const areas = houses.map(house => house.area);
    const numbers = houses.map(house => house.number);
    const natures = [...new Set(ASPECTS.map(aspect => aspect.nature))].map(name => ({ name }));
    const verbs = {
      conjunction: 'funden su energía',
      opposition: 'tiran hacia lados opuestos y piden equilibrio',
      square: 'chocan y te obligan a moverte',
      trine: 'fluyen juntos sin esfuerzo',
      sextile: 'se ayudan si les das una oportunidad',
      quincunx: 'piden ajustes constantes'
    };

    const signStyle = sign => sign.element + ' (' + elementById[sign.element].suit + ')';
    const signDetail = sign => {
      const modern = bodies.get(sign.ruler).name;
      const traditional = bodies.get(sign.rulerTrad).name;
      const rulers = modern === traditional ? this.art(modern) : this.art(modern) + ' y, en la tradición, ' + this.art(traditional);
      return sign.name + ' es de ' + signStyle(sign) + ' y de modalidad ' + sign.modality
        + '. Lo rige ' + rulers + '. Su carta es ' + cards[sign.id].name + '.';
    };
    const planetDetail = body => {
      const ruled = SIGNS.filter(sign => sign.ruler === body.id).map(sign => sign.name).join(' y ');
      return this.Art(body.name) + ' rige ' + ruled + ' en la astrología moderna. Su arcano es ' + cards[body.id].name + '.';
    };
    const aspectDetail = aspect => {
      const nature = aspect.nature === 'ajuste' ? 'de ajuste' : aspect.nature;
      return aspect.name + ' es un aspecto ' + nature + ' de ' + aspect.angle
        + '°. Los astros ' + verbs[aspect.id] + '.';
    };
    const glyph = body => ({ kind: 'glyph', glyphLabel: glyphLabels[body.id], card: cards[body.id] });
    const question = (...args) => this.question(...args);

    this._lessons = [
      { name: 'Los signos', pools: [
        SIGNS.map(sign => question('¿Qué signo es?', sign.glyph, sign, SIGNS, signDetail(sign), glyph(sign))),
        SIGNS.map(sign => question('¿Cuál es su glifo?', sign.name, glyphOptions[sign.i], glyphOptions,
          signDetail(sign), { glyphAnswers: true, card: cards[sign.id] })),
        SIGNS.map(sign => question('¿A qué signo corresponden estas fechas?', sign.dates, sign, SIGNS,
          sign.name + ' va del ' + sign.dates.replace(' – ', ' al ') + '. Es de ' + signStyle(sign)
          + '. Su carta es ' + cards[sign.id].name + '.', { card: cards[sign.id] }))
      ] },
      { name: 'Elementos y modalidades', pools: [
        SIGNS.map(sign => question('¿Cuál es su elemento?', sign.name, elementById[sign.element], elements,
          signDetail(sign), { card: cards[sign.id] })),
        SIGNS.map(sign => question('¿Cuál es su modalidad?', sign.name,
          modalities.find(option => option.name === sign.modality), modalities, signDetail(sign),
          { card: cards[sign.id] })),
        SIGNS.map(sign => question('¿Qué signo pertenece a este elemento?', elementById[sign.element].name, sign,
          SIGNS.filter(option => option === sign || option.element !== sign.element), signDetail(sign),
          { card: cards[sign.id] }))
      ] },
      { name: 'Planetas', pools: [
        planets.map(body => question('¿Qué astro es?', body.glyph, body, planets, planetDetail(body), glyph(body))),
        SIGNS.map(sign => {
          const body = bodies.get(sign.ruler);
          const choices = SIGNS.filter(option => option === sign || option.ruler !== body.id);
          return question('¿Qué signo rige en la astrología moderna?', body.name, sign, choices, planetDetail(body),
            { card: cards[body.id] });
        }),
        planets.map(body => question('¿Qué arcano le corresponde?', body.name, cards[body.id],
          planets.map(planet => cards[planet.id]), planetDetail(body), { card: cards[body.id] }))
      ] },
      { name: 'Casas', pools: [
        houses.map(house => question('¿Qué área abarca esta casa?', house.number.name, house.area, areas,
          house.explanation, { kind: 'number' })),
        houses.map(house => question('¿Qué casa abarca esta área?', house.area.name, house.number, numbers,
          house.explanation))
      ] },
      { name: 'Aspectos', pools: [
        ASPECTS.map(aspect => question('¿Qué aspecto tiene este ángulo?', aspect.angle + '°', aspect, ASPECTS,
          aspectDetail(aspect), { kind: 'number' })),
        ASPECTS.map(aspect => question('¿Cuál es la naturaleza de este aspecto?', aspect.name,
          natures.find(option => option.name === aspect.nature), natures, aspectDetail(aspect)))
      ] },
      { name: 'Leer una carta', pools: this.chartQuestions(cards, glyphLabels, houses, signStyle)
        .map(chartQuestion => [chartQuestion]) }
    ];
    return this._lessons;
  }

  chartQuestions(cards, glyphLabels, houses, signStyle) {
    const astro = this.astro();
    const { SIGNS, BODIES, ASPECTS } = astro;
    const rosario = astro.cities.find(city => city.id === 'rosario-ar');
    const chart = astro.chart({ ...rosario, y: 1992, m: 3, d: 14, hh: 8, mi: 30, system: 'placidus' });
    const [sun, moon, venus] = ['sun', 'moon', 'venus'].map(id => BODIES.find(body => body.id === id));
    const venusHouse = houses[chart.houseOfBody.venus - 1];
    const sunMoon = chart.aspects.find(aspect => aspect.a === sun.id && aspect.b === moon.id);
    const aspect = ASPECTS.find(option => option.id === sunMoon.type);
    const orb = sunMoon.orb.toFixed(2).replace('.', ',');
    const placement = (prompt, label, longitude, body) => {
      const position = astro.fmt(longitude);
      const sign = SIGNS[position.sign];
      const card = cards[sign.id];
      const display = body ? { kind: 'glyph', glyphLabel: glyphLabels[body.id], card } : { card };
      const detail = label + ' está en ' + sign.name + ' a ' + position.short + '. '
        + sign.name + ' es de ' + signStyle(sign) + ' y su carta es ' + card.name + '.';
      return this.question(prompt, body ? body.glyph : 'ASC', sign, SIGNS, detail, display);
    };

    return [
      placement('¿En qué signo está su Sol?', 'El Sol', chart.positions.sun.lon, sun),
      placement('¿Y su Luna?', 'La Luna', chart.positions.moon.lon, moon),
      placement('¿Qué signo asciende?', 'El ascendente', chart.angles.asc),
      this.question('¿En qué casa está su Venus?', venus.glyph, venusHouse.number, houses.map(house => house.number),
        'Venus está en la casa ' + venusHouse.number.name + ', la de ' + venusHouse.area.name
        + '. Su arcano es ' + cards.venus.name + '.',
        { kind: 'glyph', glyphLabel: glyphLabels[venus.id], card: cards.venus }),
      this.question('¿Qué aspecto forman el Sol y la Luna?', sun.glyph + ' ' + moon.glyph, aspect, ASPECTS,
        'El Sol y la Luna forman un ' + aspect.name.toLowerCase() + ', un aspecto ' + aspect.nature + ' de '
        + aspect.angle + '°. El orbe es de ' + orb + '°.',
        { kind: 'glyph', glyphLabel: glyphLabels[sun.id] + ' junto a una media luna' })
    ];
  }

  mulberry32(seed) {
    return () => {
      seed = (seed + 0x6D2B79F5) | 0;
      let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  shuffle(items, random) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(random() * (index + 1));
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
  }

  questions(lesson) {
    if (!this._questions) this._questions = new Map();
    if (!this._questions.has(lesson)) {
      const { pools } = this.lessonData()[lesson - 1];
      const used = new Set();
      const questions = Array.from({ length: 10 }, (_, index) => {
        const pool = pools[index % pools.length];
        const available = pool.filter(item => !used.has(item));
        const random = this.mulberry32(lesson * 100 + index);
        const bank = available.length ? available : pool;
        const item = bank[Math.floor(random() * bank.length)];
        used.add(item);
        const distractors = item.choices.filter(option => option !== item.answer);
        const choices = this.shuffle([item.answer, ...this.shuffle(distractors, random).slice(0, 3)], random);
        return { ...item, choices, correct: choices.indexOf(item.answer) };
      });
      this._questions.set(lesson, questions);
    }
    return this._questions.get(lesson);
  }

  startLesson(lesson) {
    this.setState({ lesson, q: 0, answers: [] });
  }

  pickAnswer(lesson, q, choice) {
    const state = this.state;
    if (lesson !== state.lesson || q !== state.q || state.answers[q] !== undefined) return;
    const answers = [...state.answers, choice];
    const done = answers.length === this.questions(lesson).length
      ? { ...state.done, [lesson]: true }
      : state.done;
    this.setState({ answers, done });
  }

  renderVals() {
    const { lesson, q, answers, done } = this.state;
    const lessons = this.lessonData();
    const questions = this.questions(lesson);
    const item = questions[q];
    const picked = answers[q];
    const answered = picked !== undefined;
    const lessonFinished = answers.length === questions.length;
    const lastLesson = lesson === lessons.length;

    const tint = '#2A1520';
    const ink = '#F8E6EE';
    const mustard = '#F2DC8F';
    const pink = '#F1C6DA';
    const coral = '#E5937F';
    let correct = 0;
    let streak = 0;

    const stripes = questions.map((question, index) => {
      if (answers[index] === undefined) {
        return { fill: index === q ? mustard : 'rgba(248,230,238,.2)' };
      }
      const right = answers[index] === question.correct;
      correct += Number(right);
      streak = right ? streak + 1 : 0;
      return { fill: right ? pink : coral };
    });
    const rail = lessons.map((entry, index) => {
      const number = index + 1;
      const current = number === lesson;
      const complete = Boolean(done[number]);
      return {
        number, name: entry.name, complete,
        aria: number + '. ' + entry.name + (complete ? ', completada' : ''),
        pressed: String(current),
        bg: current ? mustard : complete ? 'rgba(248,230,238,.3)' : 'transparent',
        border: current ? mustard : complete ? 'transparent' : ink,
        ink: current ? tint : ink,
        pick: () => { if (number !== this.state.lesson) this.startLesson(number); }
      };
    });
    const options = item.choices.map((option, index) => {
      const right = answered && index === item.correct;
      const wrong = answered && index === picked && !right;
      const highlight = right || wrong;
      const bg = right ? pink : wrong ? coral : 'transparent';
      const aria = (option.aria || option.name)
        + (right ? ', respuesta correcta' : wrong ? ', tu respuesta' : '');
      return {
        name: option.name, aria, bg,
        border: highlight ? bg : ink,
        ink: highlight ? tint : ink,
        opacity: answered && !highlight ? .4 : 1,
        cursor: answered ? 'default' : 'pointer',
        textClass: item.glyphAnswers ? 'glyph' : '',
        textSize: item.glyphAnswers ? '34px' : '18px',
        hasMark: Boolean(option.mark),
        mark: option.mark || '',
        markColor: highlight ? tint : option.color || ink,
        pick: () => this.pickAnswer(lesson, q, index)
      };
    });

    const right = picked === item.correct;
    const score = correct + ' de ' + questions.length;
    return {
      rail, stripes, options, answered, lessonFinished, lastLesson,
      lessonInProgress: !lessonFinished,
      waiting: !answered,
      lessonName: lesson + '. ' + lessons[lesson - 1].name,
      score: score + ' · racha ' + streak,
      scoreDescription: 'Pregunta ' + (q + 1) + ' de ' + questions.length + '. ' + score
        + ' aciertos. Racha de ' + streak + '.',
      finalScore: lessonFinished ? score : '',
      prompt: item.prompt,
      stimulus: item.stimulus,
      stimulusLabel: item.glyphLabel || '',
      glyphStimulus: item.kind === 'glyph',
      numberStimulus: item.kind === 'number',
      wordStimulus: item.kind === 'word',
      isChart: lastLesson,
      verdict: right ? 'Bien' : 'No',
      verdictColor: right ? pink : coral,
      explanation: item.explanation,
      card: item.card || {},
      hasCard: Boolean(item.card),
      cardColumn: item.card ? '42px' : '',
      nextQuestion: () => {
        const state = this.state;
        if (state.lesson === lesson && state.q === q && state.answers[q] !== undefined && q + 1 < questions.length) {
          this.setState({ q: q + 1 });
        }
      },
      repeatLesson: () => {
        if (lessonFinished && this.state.lesson === lesson) this.startLesson(lesson);
      },
      nextLesson: () => {
        if (lessonFinished && !lastLesson && this.state.lesson === lesson) this.startLesson(lesson + 1);
      },
      nextLessonOpacity: lastLesson ? .5 : 1,
      nextLessonCursor: lastLesson ? 'default' : 'pointer'
    };
  }
}
return Object.assign({"id":"aprender","bg":"#4B2D42","ink":"#F8E6EE","layouts":[{"w":390,"h":844,"mobile":true,"css":":host{all:initial;display:block;-webkit-font-smoothing:antialiased}\n.ab-root{background:none!important}.ab-root>.grain{display:none!important}\n:host{margin:0;background:#4B2D42}\na{color:#F8E6EE}\na:hover{color:#F2DC8F}\n.grain{position:absolute;inset:0;pointer-events:none;background-image:url(img/grain.svg);mix-blend-mode:overlay;opacity:.55}\n.glyph{font-family:'Noto Sans Symbols','Apple Symbols','Segoe UI Symbol',sans-serif;font-variant-emoji:text;font-weight:700;line-height:1;font-style:normal}\n.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.quiz-chip:not(:disabled):hover:not(:focus-visible){outline:1px solid currentColor;outline-offset:-3px}\n.verdict-action:not(:disabled):hover{background:#4B2D42}\n:focus-visible{outline:2px solid #F2DC8F;outline-offset:3px}\n.verdict-action:focus-visible{outline-color:#2A1520}\n@keyframes reveal-verdict{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}\n}\n","tpl":[{"e":"div","a":[["class","ab-root"],["style","position:relative;width:390px;overflow:clip;box-sizing:border-box;padding-bottom:30px;background:#4B2D42;color:#F8E6EE;font-family:'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"div","a":[["class","grain"]],"c":[]},"\n",{"e":"main","a":[["style","position:relative;margin:16px 18px 0"]],"c":["\n",{"e":"div","a":[["role","group"],["aria-label","Lecciones"],["style","display:flex;justify-content:space-between;gap:8px"]],"c":["\n",{"for":"rail","as":"item","c":["\n",{"e":"button","a":[["type","button"],["class","quiz-chip"],["onClick",{"on":"click","w":"item.pick"}],["aria-label",{"w":"item.aria"}],["aria-pressed",{"w":"item.pressed"}],["style",{"p":["box-sizing:border-box;width:44px;height:44px;padding:0;border:1.5px solid ","item.border",";background:","item.bg",";color:","item.ink",";font:400 14px 'Space Mono',monospace;cursor:pointer;transition:background-color .35s cubic-bezier(.2,.8,.2,1),color .35s cubic-bezier(.2,.8,.2,1)"]}]],"c":[{"t":["","item.number",""]}]},"\n"]},"\n"]},"\n",{"e":"h1","a":[["style","margin:12px 0 0;font-size:26px;line-height:.95;font-weight:400;letter-spacing:-.04em"]],"c":[{"t":["","lessonName",""]}]},"\n",{"e":"div","a":[["style","margin-top:12px"]],"c":["\n",{"e":"div","a":[["aria-hidden","true"],["style","display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:5px;height:10px"]],"c":["\n",{"for":"stripes","as":"stripe","c":["\n",{"e":"span","a":[["style",{"p":["background:","stripe.fill",";transition:background-color .4s cubic-bezier(.2,.8,.2,1)"]}]],"c":[]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:6px 0 0;font:400 11px/14px 'Space Mono',monospace;letter-spacing:.14em"]],"c":[{"e":"span","a":[["aria-hidden","true"]],"c":[{"t":["","score",""]}]},{"e":"span","a":[["class","vh"]],"c":[{"t":["","scoreDescription",""]}]}]},"\n"]},"\n",{"e":"section","a":[["aria-labelledby","quiz-prompt"],["style","position:relative;display:grid;grid-template-columns:minmax(0,1fr) 28px;gap:10px;box-sizing:border-box;height:230px;margin-top:12px;padding:20px;background:#2A1520"]],"c":["\n",{"e":"div","a":[["style","display:grid;grid-template-rows:auto minmax(0,1fr) auto;min-width:0"]],"c":["\n",{"e":"h2","a":[["id","quiz-prompt"],["style","margin:0;font:400 11px/1.2 'Space Mono',monospace;letter-spacing:.16em;text-transform:uppercase"]],"c":[{"t":["","prompt",""]}]},"\n",{"e":"div","a":[["style","display:grid;place-items:center;min-width:0;text-align:center"]],"c":["\n",{"if":"glyphStimulus","c":["\n",{"e":"span","a":[["role","img"],["aria-label",{"w":"stimulusLabel"}],["class","glyph"],["style","display:block;color:#F2DC8F;font-size:128px;white-space:nowrap"]],"c":[{"t":["","stimulus",""]}]},"\n"]},"\n",{"if":"numberStimulus","c":["\n",{"e":"span","a":[["style","color:#F2DC8F;font:900 120px/.8 'Big Shoulders Display','Arial Narrow',sans-serif;letter-spacing:-.02em"]],"c":[{"t":["","stimulus",""]}]},"\n"]},"\n",{"if":"wordStimulus","c":["\n",{"e":"span","a":[["style","font-size:44px;line-height:.95;font-weight:400;letter-spacing:-.04em;text-wrap:balance"]],"c":[{"t":["","stimulus",""]}]},"\n"]},"\n"]},"\n",{"if":"isChart","c":["\n",{"e":"p","a":[["style","margin:0;text-align:center;font:400 10px/1.2 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase"]],"c":["Martina · 14 mar 1992 · 08:30 · Rosario"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["aria-hidden","true"],["style","display:grid;place-items:center"]],"c":["\n",{"e":"span","a":[["style","writing-mode:vertical-rl;transform:rotate(180deg);font:900 32px/.78 'Big Shoulders Display','Arial Narrow',sans-serif;white-space:nowrap;text-transform:uppercase;color:rgba(248,230,238,.3)"]],"c":["Aprender"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["role","group"],["aria-label","Respuestas"],["style","display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,64px);gap:8px;margin-top:10px"]],"c":["\n",{"for":"options","as":"option","c":["\n",{"e":"button","a":[["type","button"],["class","quiz-chip"],["onClick",{"on":"click","w":"option.pick"}],["disabled",{"w":"answered"}],["aria-label",{"w":"option.aria"}],["style",{"p":["display:flex;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;min-width:0;min-height:64px;padding:3px 8px;border:1.5px solid ","option.border",";background:","option.bg",";color:","option.ink",";opacity:","option.opacity",";font:600 18px/1.03 'Inter Tight',system-ui,sans-serif;text-align:center;cursor:","option.cursor",";transition:background-color .35s cubic-bezier(.2,.8,.2,1),opacity .35s cubic-bezier(.2,.8,.2,1)"]}]],"c":["\n",{"if":"option.hasMark","c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","12"],["height","12"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["flex:none;color:","option.markColor",""]}]],"c":[{"e":"path","a":[["d",{"w":"option.mark"}]],"c":[]}]},"\n"]},"\n",{"e":"span","a":[["class",{"w":"option.textClass"}],["style",{"p":["font-size:","option.textSize",""]}]],"c":[{"t":["","option.name",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["aria-live","polite"],["style","height:179px;margin-top:12px"]],"c":["\n",{"if":"waiting","c":["\n",{"e":"p","a":[["aria-hidden","true"],["style","display:flex;align-items:center;box-sizing:border-box;height:100%;margin:0;padding:14px 18px;border:1.5px solid rgba(248,230,238,.22);color:rgba(248,230,238,.66);font-size:15px;line-height:1.3;font-weight:500"]],"c":["Elige una y te digo si acertaste."]},"\n"]},"\n",{"if":"answered","c":["\n",{"e":"section","a":[["aria-label","Resultado"],["style",{"p":["display:grid;grid-template-rows:minmax(0,1fr) 48px;gap:8px;box-sizing:border-box;height:100%;padding:12px;background:","verdictColor",";color:#2A1520;animation:reveal-verdict .35s cubic-bezier(.2,.8,.2,1) both"]}]],"c":["\n",{"e":"div","a":[["style",{"p":["display:grid;grid-template-columns:60px minmax(0,1fr) ","cardColumn",";align-items:start;gap:8px"]}]],"c":["\n",{"e":"div","a":[],"c":["\n",{"e":"h2","a":[["style","margin:2px 0 0;font:900 44px/.8 'Big Shoulders Display','Arial Narrow',sans-serif;text-transform:uppercase"]],"c":[{"t":["","verdict",""]}]},"\n",{"e":"p","a":[["style","margin:7px 0 0;font:400 10px/1.25 'Space Mono',monospace"]],"c":[{"t":["","finalScore",""]}]},"\n"]},"\n",{"e":"p","a":[["style","margin:1px 0 0;font-size:15px;line-height:1.17;font-weight:500"]],"c":[{"t":["","explanation",""]}]},"\n",{"if":"hasCard","c":["\n",{"e":"figure","a":[["style","display:grid;justify-items:center;align-self:start;gap:5px;margin:0;padding-top:1px"]],"c":["\n",{"e":"img","a":[["src",{"w":"card.image"}],["alt",""],["style","display:block;width:36px;height:62px;object-fit:cover;border-radius:4px;box-shadow:0 18px 34px rgba(20,8,16,.45)"]],"c":[]},"\n",{"e":"figcaption","a":[["style","font:400 10px/1 'Space Mono',monospace;letter-spacing:.14em"]],"c":[{"t":["","card.number",""]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["style","display:flex;gap:8px"]],"c":["\n",{"if":"lessonInProgress","c":[{"e":"button","a":[["type","button"],["class","verdict-action"],["onClick",{"on":"click","w":"nextQuestion"}],["style","flex:1;min-height:48px;padding:0 10px;border:0;background:#2A1520;color:#F8E6EE;font:600 16px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["Siguiente"]}]},"\n",{"if":"lessonFinished","c":[{"e":"button","a":[["type","button"],["class","verdict-action"],["onClick",{"on":"click","w":"repeatLesson"}],["style","flex:1;min-height:48px;padding:0 10px;border:0;background:#2A1520;color:#F8E6EE;font:600 16px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["Repetir"]}]},"\n",{"if":"lessonFinished","c":[{"e":"button","a":[["type","button"],["class","verdict-action"],["disabled",{"w":"lastLesson"}],["onClick",{"on":"click","w":"nextLesson"}],["style",{"p":["flex:1.5;min-height:48px;padding:0 10px;border:0;background:#2A1520;color:#F8E6EE;opacity:","nextLessonOpacity",";font:600 16px 'Inter Tight',system-ui,sans-serif;cursor:","nextLessonCursor",""]}]],"c":["Siguiente lección"]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]}]},{"w":1280,"h":680,"mobile":false,"css":":host{all:initial;display:block;-webkit-font-smoothing:antialiased}\n.ab-root{background:none!important}.ab-root>.grain{display:none!important}\n:host{margin:0;background:#4B2D42}\na{color:#F8E6EE}\na:hover{color:#F2DC8F}\n.grain{position:absolute;inset:0;pointer-events:none;background-image:url(img/grain.svg);mix-blend-mode:overlay;opacity:.55}\n.glyph{font-family:'Noto Sans Symbols','Apple Symbols','Segoe UI Symbol',sans-serif;font-variant-emoji:text;font-weight:700;line-height:1;font-style:normal}\n.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.b-nav:hover{background-color:rgba(248,230,238,.12)}\n.quiz-chip:not(:disabled):hover:not(:focus-visible){outline:1px solid currentColor;outline-offset:-4px}\n.lesson-name{transition:color .35s cubic-bezier(.2,.8,.2,1)}\n.lesson[aria-pressed='true'] .lesson-name{color:#F2DC8F}\n.lesson:not([aria-pressed='true']):hover .lesson-name{text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:5px}\n.opt{font-size:20px}\n.opt.glyph{font-size:40px}\n.verdict-action:not(:disabled):hover{background:#4B2D42}\n:focus-visible{outline:2px solid #F2DC8F;outline-offset:3px}\n.verdict-action:focus-visible{outline-color:#2A1520}\n@keyframes reveal-verdict{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}\n}\n","tpl":[{"e":"div","a":[["class","ab-root"],["style","position:relative;width:1280px;height:680px;overflow:hidden;display:grid;grid-template-rows:minmax(0,1fr);background:#4B2D42;color:#F8E6EE;font-family:'Inter Tight',system-ui,sans-serif"]],"c":["\n",{"e":"div","a":[["class","grain"]],"c":[]},"\n",{"e":"div","a":[["style","position:relative;display:grid;grid-template-columns:150px 256px minmax(0,1fr);column-gap:32px;box-sizing:border-box;min-height:0;padding:0 28px 0 0"]],"c":["\n",{"e":"div","a":[["aria-hidden","true"],["style","display:flex;align-items:center;justify-content:center;overflow:hidden"]],"c":["\n",{"e":"span","a":[["style","writing-mode:vertical-rl;transform:rotate(180deg) scaleX(.78);flex:none;font-family:'Big Shoulders Display','Arial Narrow',sans-serif;font-size:180px;font-weight:900;line-height:.78;letter-spacing:-.02em;color:#F1C6DA;white-space:nowrap"]],"c":["APRENDER"]},"\n"]},"\n",{"e":"div","a":[["style","padding-top:30px"]],"c":["\n",{"e":"h2","a":[["id","learn-d-lecciones"],["style","margin:0 0 6px;font:11px/1.25 'Space Mono',monospace;font-weight:400;letter-spacing:.14em;text-transform:uppercase;color:rgba(248,230,238,.72)"]],"c":["Lecciones"]},"\n",{"e":"div","a":[["role","group"],["aria-labelledby","learn-d-lecciones"],["style","border-top:1px solid rgba(248,230,238,.22)"]],"c":["\n",{"for":"rail","as":"item","c":["\n",{"e":"button","a":[["type","button"],["class","lesson"],["onClick",{"on":"click","w":"item.pick"}],["aria-label",{"w":"item.aria"}],["aria-pressed",{"w":"item.pressed"}],["style","display:grid;grid-template-columns:40px minmax(0,1fr) 16px;align-items:center;gap:14px;width:100%;min-height:60px;box-sizing:border-box;padding:9px 0;border:0;border-bottom:1px solid rgba(248,230,238,.22);background:transparent;color:#F8E6EE;font:500 17px/1.15 'Inter Tight',system-ui,sans-serif;text-align:left;cursor:pointer"]],"c":["\n",{"e":"span","a":[["aria-hidden","true"],["style",{"p":["display:grid;place-items:center;width:40px;height:40px;box-sizing:border-box;border:1.5px solid ","item.border",";background:","item.bg",";color:","item.ink",";font:400 14px 'Space Mono',monospace;transition:background-color .35s cubic-bezier(.2,.8,.2,1),color .35s cubic-bezier(.2,.8,.2,1)"]}]],"c":[{"t":["","item.number",""]}]},"\n",{"e":"span","a":[["class","lesson-name"]],"c":[{"t":["","item.name",""]}]},"\n",{"if":"item.complete","c":[{"e":"svg","a":[["aria-hidden","true"],["width","16"],["height","16"],["viewBox","0 0 16 16"],["fill","none"],["stroke","#F1C6DA"],["stroke-width","1.8"],["stroke-linecap","round"],["stroke-linejoin","round"]],"c":[{"e":"path","a":[["d","M3 8.5 6.5 12 13 4.5"]],"c":[]}]}]},"\n"]},"\n"]},"\n"]},"\n",{"e":"p","a":[["style","margin:22px 0 0;color:rgba(248,230,238,.72);font-size:15px;line-height:1.35"]],"c":["Diez preguntas por lección. Al responder verás la carta del tarot que va con cada signo y cada planeta."]},"\n"]},"\n",{"e":"main","a":[["style","display:grid;grid-template-columns:minmax(0,1fr) 320px;grid-template-rows:auto 330px auto;column-gap:28px;align-content:start;min-width:0;padding-top:28px"]],"c":["\n",{"e":"div","a":[["style","grid-column:1 / -1;margin-bottom:18px"]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:baseline;justify-content:space-between;gap:24px"]],"c":["\n",{"e":"h1","a":[["style","margin:0;font-size:40px;line-height:1;font-weight:400;letter-spacing:-.045em;white-space:nowrap"]],"c":[{"t":["","lessonName",""]}]},"\n",{"e":"p","a":[["style","margin:0;font:400 12px/1.25 'Space Mono',monospace;letter-spacing:.14em;white-space:nowrap"]],"c":[{"e":"span","a":[["aria-hidden","true"]],"c":[{"t":["","score",""]}]},{"e":"span","a":[["class","vh"]],"c":[{"t":["","scoreDescription",""]}]}]},"\n"]},"\n",{"e":"div","a":[["aria-hidden","true"],["style","display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:6px;height:12px;margin-top:16px"]],"c":["\n",{"for":"stripes","as":"stripe","c":["\n",{"e":"span","a":[["style",{"p":["background:","stripe.fill",";transition:background-color .4s cubic-bezier(.2,.8,.2,1)"]}]],"c":[]},"\n"]},"\n"]},"\n"]},"\n",{"e":"section","a":[["aria-labelledby","learn-d-prompt"],["style","display:grid;grid-template-rows:auto minmax(0,1fr) auto;box-sizing:border-box;min-width:0;padding:22px 24px;background:#2A1520"]],"c":["\n",{"e":"h2","a":[["id","learn-d-prompt"],["style","margin:0;font:400 12px/1.25 'Space Mono',monospace;letter-spacing:.16em;text-transform:uppercase"]],"c":[{"t":["","prompt",""]}]},"\n",{"e":"div","a":[["style","display:grid;place-items:center;min-width:0;text-align:center"]],"c":["\n",{"if":"glyphStimulus","c":["\n",{"e":"span","a":[["role","img"],["aria-label",{"w":"stimulusLabel"}],["class","glyph"],["style","display:block;color:#F2DC8F;font-size:176px;white-space:nowrap"]],"c":[{"t":["","stimulus",""]}]},"\n"]},"\n",{"if":"numberStimulus","c":["\n",{"e":"span","a":[["style","color:#F2DC8F;font:900 168px/.8 'Big Shoulders Display','Arial Narrow',sans-serif;letter-spacing:-.02em"]],"c":[{"t":["","stimulus",""]}]},"\n"]},"\n",{"if":"wordStimulus","c":["\n",{"e":"span","a":[["style","font-size:56px;line-height:.95;font-weight:400;letter-spacing:-.04em;text-wrap:balance"]],"c":[{"t":["","stimulus",""]}]},"\n"]},"\n"]},"\n",{"if":"isChart","c":["\n",{"e":"p","a":[["style","margin:0;text-align:center;font:400 11px/1.25 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase"]],"c":["Martina · 14 mar 1992 · 08:30 · Rosario"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["aria-live","polite"],["style","grid-row:2 / 4;grid-column:2;min-height:0"]],"c":["\n",{"if":"waiting","c":["\n",{"e":"p","a":[["aria-hidden","true"],["style","box-sizing:border-box;height:100%;margin:0;padding:22px 24px;border:1.5px solid rgba(248,230,238,.22);color:rgba(248,230,238,.66);font-size:20px;line-height:1.25;font-weight:500"]],"c":["Elige una y te digo si acertaste."]},"\n"]},"\n",{"if":"answered","c":["\n",{"e":"section","a":[["aria-label","Resultado"],["style",{"p":["display:flex;flex-direction:column;box-sizing:border-box;height:100%;padding:22px;background:","verdictColor",";color:#2A1520;animation:reveal-verdict .35s cubic-bezier(.2,.8,.2,1) both"]}]],"c":["\n",{"e":"div","a":[["style","display:flex;align-items:flex-end;justify-content:space-between;gap:12px"]],"c":["\n",{"e":"h2","a":[["style","margin:0;font:900 96px/.8 'Big Shoulders Display','Arial Narrow',sans-serif;text-transform:uppercase"]],"c":[{"t":["","verdict",""]}]},"\n",{"e":"p","a":[["style","margin:0;font:400 12px/1.25 'Space Mono',monospace;letter-spacing:.08em;white-space:nowrap"]],"c":[{"t":["","finalScore",""]}]},"\n"]},"\n",{"e":"p","a":[["style","margin:18px 0 0;font-size:17px;line-height:1.3;font-weight:500"]],"c":[{"t":["","explanation",""]}]},"\n",{"if":"hasCard","c":["\n",{"e":"figure","a":[["style","display:flex;align-items:flex-end;gap:14px;margin:18px 0 0"]],"c":["\n",{"e":"img","a":[["src",{"w":"card.image"}],["alt",""],["style","display:block;flex:none;width:78px;height:134px;object-fit:cover;border-radius:5px;box-shadow:0 18px 34px rgba(20,8,16,.45)"]],"c":[]},"\n",{"e":"figcaption","a":[["style","display:grid;gap:6px"]],"c":[{"e":"span","a":[["style","font:400 11px/1 'Space Mono',monospace;letter-spacing:.14em"]],"c":[{"t":["","card.number",""]}]},{"e":"span","a":[["style","font-size:17px;line-height:1.1;font-weight:600"]],"c":[{"t":["","card.name",""]}]}]},"\n"]},"\n"]},"\n",{"e":"div","a":[["style","display:flex;gap:8px;margin-top:auto;padding-top:16px"]],"c":["\n",{"if":"lessonInProgress","c":[{"e":"button","a":[["type","button"],["class","verdict-action"],["onClick",{"on":"click","w":"nextQuestion"}],["style","flex:1;min-height:50px;padding:0 10px;border:0;background:#2A1520;color:#F8E6EE;font:600 16px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["Siguiente"]}]},"\n",{"if":"lessonFinished","c":[{"e":"button","a":[["type","button"],["class","verdict-action"],["onClick",{"on":"click","w":"repeatLesson"}],["style","flex:1;min-height:50px;padding:0 8px;border:0;background:#2A1520;color:#F8E6EE;font:600 15px 'Inter Tight',system-ui,sans-serif;cursor:pointer"]],"c":["Repetir"]}]},"\n",{"if":"lessonFinished","c":[{"e":"button","a":[["type","button"],["class","verdict-action"],["disabled",{"w":"lastLesson"}],["onClick",{"on":"click","w":"nextLesson"}],["style",{"p":["flex:1.6;min-height:50px;padding:0 8px;border:0;background:#2A1520;color:#F8E6EE;opacity:","nextLessonOpacity",";font:600 15px 'Inter Tight',system-ui,sans-serif;cursor:","nextLessonCursor",""]}]],"c":["Siguiente lección"]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n",{"e":"div","a":[["role","group"],["aria-label","Respuestas"],["style","display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,76px);gap:10px;margin-top:12px"]],"c":["\n",{"for":"options","as":"option","c":["\n",{"e":"button","a":[["type","button"],["class","quiz-chip"],["onClick",{"on":"click","w":"option.pick"}],["disabled",{"w":"answered"}],["aria-label",{"w":"option.aria"}],["style",{"p":["display:flex;align-items:center;justify-content:center;gap:10px;box-sizing:border-box;min-width:0;padding:4px 12px;border:1.5px solid ","option.border",";background:","option.bg",";color:","option.ink",";opacity:","option.opacity",";font:600 20px/1.05 'Inter Tight',system-ui,sans-serif;text-align:center;cursor:","option.cursor",";transition:background-color .35s cubic-bezier(.2,.8,.2,1),opacity .35s cubic-bezier(.2,.8,.2,1)"]}]],"c":["\n",{"if":"option.hasMark","c":["\n",{"e":"svg","a":[["aria-hidden","true"],["width","14"],["height","14"],["viewBox","0 0 12 12"],["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"],["style",{"p":["flex:none;color:","option.markColor",""]}]],"c":[{"e":"path","a":[["d",{"w":"option.mark"}]],"c":[]}]},"\n"]},"\n",{"e":"span","a":[["class",{"p":["opt ","option.textClass",""]}]],"c":[{"t":["","option.name",""]}]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]},"\n"]}]}]}, {
  Logic: Component
});
})();
