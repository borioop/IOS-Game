// Skill ratings are fractions [0,1]. Angles are in radians.
export const defaults = Object.freeze({
  speed: .8, acceleration: .8, strength: .8, technique: .8,
  vision: .8, finishing: .8, passing: .8, dribbling: .8,
  composure: .8, stamina: .8, heading: .8, weakFoot: .8, positioning: .8
})
const specialty = { dribble: 'dribbling', header: 'heading' }
// v66: one foot for a shot, a volley and a pass.
const foot = ['foot','shot','pass','volley']
const unit = value => Math.max(0, Math.min(1, value))

export function profile(state, kind) {
  const rating = name => unit(state.attrs?.[name] ?? defaults[name])
  const fatigue = unit(state.fatigue ?? 0)
  const pressure = unit(state.pressure ?? 0)
  const timingError = 1 - unit(state.timing ?? 1)
  const weakerSide = kind === 'header' ? 0 : unit((state.leftFoot?1:-1)*(state.angle ?? 0) / .55)
  const technique = rating('technique')
  const ability = .55 * unit(state.skill ?? .8)
    + .2 * (foot.includes(kind) ? (rating('finishing')+rating('passing'))/2 : rating(specialty[kind] ?? 'technique'))
    + .15 * technique + .1 * rating('strength')
  const skill = ability * (1 - pressure * (.32 - .24 * rating('composure')))
    * (1 - timingError * (.55 - .3 * technique))
    * (1 - .3 * weakerSide * (1 - rating('weakFoot')))
  return {
    speed: 5 + 4 * rating('speed') * (1 - .45 * fatigue),
    acceleration: 8 + 12 * rating('acceleration') * (1 - .5 * fatigue),
    skill,
    vision: rating('vision') * (1 - .25 * pressure),
    reach: .55 + .55 * rating('positioning'),
    effort: .01 + .03 * (1 - rating('stamina'))
  }
}
