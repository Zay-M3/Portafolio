/**
 * Black hole merger easter egg.
 *
 * Leave the cursor (a small black hole) over the big one and they merge, the way real
 * binaries do: an inspiral that speeds up, a merger that sends a gravitational wave
 * across the page, a ringdown, a few calm seconds, then everything plays backwards.
 *
 * Every visual is a pure function of `tau` (seconds into the timeline), so rewinding
 * is just running `tau` back to zero.
 */

/** How long the cursor must stay on the black hole before the merger starts. */
export const DWELL_SECONDS = 1.8
export const INSPIRAL_SECONDS = 3.2
export const HOLD_SECONDS = 5
const END_SECONDS = INSPIRAL_SECONDS + HOLD_SECONDS
const REWIND_SPEED = 2.5

/** Orbits completed during the inspiral. */
const ORBITS = 3.5
/** The orbit lies in the disk plane, seen almost edge-on: vertical squash on screen. */
const ORBIT_TILT = 0.35
/** Radius of the black hole's shadow, in shader units (see holeGeometry). */
const SHADOW_RADIUS = 0.17
/** Cursor counts as "on the black hole" within this radius, in shader units. */
const ZONE_RADIUS = 0.24
/** How much bigger the merged black hole looks once it settles. */
const MERGED_GROWTH = 0.3
/** Extra size at the burst, ringing down to MERGED_GROWTH. */
const BURST_OVERSHOOT = 0.15
/** The big black hole draws in just before the merger (anticipation). */
const PRE_MERGER_SQUEEZE = 0.08
/** The cursor's black hole shrinks from this lens strength to the next as it is consumed. */
const COMPANION_START = 1.4
const COMPANION_END = 0.45

const WAVE_SPEED_PX = 1500
const WAVE_WIDTH_PX = 90
const WAVE_AMP_PX = 20
const SHAKE_PX = 14
/** Rumble that builds up during the last part of the inspiral. */
const RUMBLE_PX = 2.5
/** Jitter on each letter while the heavy black hole pulls on the page. */
const TREMBLE_PX = 1.5

export type MergerMode = 'idle' | 'forward' | 'rewind'

export interface MergerFrame {
  /** Companion (the cursor's black hole) offset from the big one, CSS px. Null once merged. */
  companion: { x: number; y: number } | null
  /** Strength of the companion's lens, 0 = gone. */
  companionStrength: number
  /** Merger flash, 0..1. */
  flash: number
  /** Apparent size of the black hole, 1 = before the merger. */
  scale: number
  /** Gravitational-wave strain over the whole scene (plus/cross polarisation) and its phase. */
  strain: number
  strainPhase: number
  /** Expanding gravitational-wave ripple, all in CSS px. */
  waveRadius: number
  waveAmp: number
  waveWidth: number
  /** Page shake at the merger, CSS px. */
  shakeX: number
  shakeY: number
  /** How hard the big black hole pulls the page's text towards it, 0..1. */
  pull: number
  /** Per-letter jitter while it pulls, CSS px. */
  tremble: number
  /** Seconds into the timeline (drives deterministic jitter). */
  time: number
  /** +1 playing forward, -1 rewinding. */
  direction: number
}

const IDLE_FRAME: MergerFrame = {
  companion: null,
  companionStrength: 0,
  flash: 0,
  scale: 1,
  strain: 0,
  strainPhase: 0,
  waveRadius: 0,
  waveAmp: 0,
  waveWidth: WAVE_WIDTH_PX,
  shakeX: 0,
  shakeY: 0,
  pull: 0,
  tremble: 0,
  time: 0,
  direction: 1,
}

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export interface HoleGeometry {
  /** Centre of the black hole in viewport px. */
  center: { x: number; y: number }
  /** CSS px per shader unit. */
  unit: number
  /** Radius around the centre that arms the merger, px. */
  zone: number
}

/** Where the shader draws the black hole inside the hero (mirrors the shader's uv setup). */
export function holeGeometry(rect: DOMRect): HoleGeometry {
  const zoom = Math.max(1, (0.9 * rect.height) / rect.width)
  const unit = rect.height / zoom
  return {
    center: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 - 0.06 * unit },
    unit,
    zone: ZONE_RADIUS * unit,
  }
}

export class MergerController {
  mode: MergerMode = 'idle'
  tau = 0
  dwell = 0
  frame: MergerFrame = IDLE_FRAME
  /** Latest geometry, so every layer agrees on where the black hole is. */
  center = { x: 0, y: 0 }
  unit = 1
  private r0 = 0
  private phi0 = 0

  /** 0..1 while the cursor is arming the merger. */
  get dwellProgress() {
    return this.mode === 'idle' ? Math.min(1, this.dwell / DWELL_SECONDS) : 0
  }

  get busy() {
    return this.mode !== 'idle'
  }

  /** `offset` is the cursor minus the black hole centre, CSS px. */
  update(dt: number, inZone: boolean, offset: { x: number; y: number }) {
    if (this.mode === 'idle') {
      this.dwell = inZone ? this.dwell + dt : 0
      if (this.dwell >= DWELL_SECONDS) this.start(offset)
    } else if (this.mode === 'forward') {
      this.tau += dt
      const abandoned = this.tau < INSPIRAL_SECONDS && !inZone
      if (abandoned || this.tau >= END_SECONDS) this.mode = 'rewind'
    } else {
      this.tau -= dt * REWIND_SPEED
      if (this.tau <= 0) {
        this.tau = 0
        this.dwell = 0
        this.mode = 'idle'
      }
    }
    this.frame = this.mode === 'idle' ? IDLE_FRAME : this.compute()
  }

  private start(offset: { x: number; y: number }) {
    // Put the cursor's position on the tilted orbit, so the spiral starts exactly there.
    const ox = offset.x
    const oy = -offset.y / ORBIT_TILT
    this.r0 = Math.hypot(ox, oy)
    this.phi0 = Math.atan2(oy, ox)
    this.tau = 0
    this.dwell = 0
    this.mode = 'forward'
  }

  private compute(): MergerFrame {
    const tau = this.tau
    const u = Math.min(tau / INSPIRAL_SECONDS, 1)
    const left = 1 - u
    const sinceMerger = tau - INSPIRAL_SECONDS
    const merged = sinceMerger >= 0

    // Gravitational-wave inspiral: separation shrinks as (t_c - t)^(1/4), so the orbit
    // speeds up as it tightens; the orbital phase is that rate integrated in closed form.
    const phiEnd = this.phi0 + ORBITS * 2 * Math.PI
    const phi = this.phi0 + ORBITS * 2 * Math.PI * (1 - left ** 0.625)

    let companion: MergerFrame['companion'] = null
    let companionStrength = 0
    if (!merged) {
      const r = this.r0 * left ** 0.25
      const x = r * Math.cos(phi)
      const y = -r * Math.sin(phi) * ORBIT_TILT
      // On the far side of the orbit the companion passes behind the big black hole.
      const behind =
        smoothstep(0, 0.25, Math.sin(phi)) *
        smoothstep(SHADOW_RADIUS * 1.05, SHADOW_RADIUS * 0.75, Math.hypot(x, y) / this.unit)
      companion = { x, y }
      // Being consumed: the cursor's black hole shrinks as it spirals in.
      const size = COMPANION_START - (COMPANION_START - COMPANION_END) * u ** 1.5
      companionStrength = size * (1 - behind) * (1 - smoothstep(0.97, 1, u))
    }

    const flash = merged ? Math.exp(-sinceMerger * 3.5) : smoothstep(INSPIRAL_SECONDS - 0.25, INSPIRAL_SECONDS, tau) ** 3

    // Size: draws in just before the merger, bursts past its final size, rings down, settles bigger.
    const squeezed = 1 - PRE_MERGER_SQUEEZE * smoothstep(0.75, 1, u)
    const settled = merged
      ? 1 + MERGED_GROWTH + BURST_OVERSHOOT * Math.exp(-sinceMerger * 2.2) * Math.cos(sinceMerger * 14)
      : squeezed
    const scale = merged ? squeezed + (settled - squeezed) * smoothstep(0, 0.25, sinceMerger) : squeezed

    // Strain grows through the inspiral (a "chirp") and rings down after the merger.
    const strain = merged
      ? 0.03 * Math.exp(-sinceMerger * 2.2)
      : 0.01 * Math.min(3, left ** -0.25) * smoothstep(0, 0.4, u)
    const strainPhase = merged ? 2 * phiEnd + sinceMerger * 40 : 2 * phi

    // The heavier black hole pulls the page: a little during the inspiral, hard at the merger,
    // then it eases to a steady pull while the merged black hole sits there.
    const inspiralPull = 0.35 * smoothstep(0.2, 1, u)
    const pull = merged
      ? inspiralPull + (0.25 + 0.4 * Math.exp(-sinceMerger * 1.5)) * smoothstep(0, 0.15, sinceMerger)
      : inspiralPull

    const shake = merged
      ? SHAKE_PX * Math.exp(-sinceMerger * 2.4)
      : RUMBLE_PX * smoothstep(0.7, 1, u)

    return {
      companion,
      companionStrength,
      flash,
      scale,
      strain,
      strainPhase,
      waveRadius: merged ? sinceMerger * WAVE_SPEED_PX : 0,
      waveAmp: merged ? WAVE_AMP_PX * Math.exp(-sinceMerger * 0.9) : 0,
      waveWidth: WAVE_WIDTH_PX,
      // Deterministic jitter (sums of sines of tau) so the shake also plays backwards.
      shakeX: shake * (Math.sin(tau * 83) + 0.5 * Math.sin(tau * 137 + 1)),
      shakeY: shake * (Math.cos(tau * 71) + 0.5 * Math.sin(tau * 113 + 2)),
      pull,
      tremble: TREMBLE_PX * pull,
      time: tau,
      direction: this.mode === 'rewind' ? -1 : 1,
    }
  }
}
