import { Fraunces, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import ds from "./purrsistDesignSystem.module.css";

// Purrsist's own typefaces, loaded only when this section uses them
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: "600", preload: false });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], weight: ["400", "500", "600"], preload: false });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: "500", preload: false });

/* Everything below mirrors Purrsist's code: tokens.css, button, add-to-backlog, daily-dashboard and scheduled-toast. */

const CORE = [["Foreground", "foreground", "light"], ["Muted", "muted", "light"], ["Accent", "accent", "light"], ["Accent soft", "accent-soft"], ["Background", "background"], ["Surface", "surface"]];
const FEEDBACK = [["Success", "success", "light"], ["Warning", "warning", "light"], ["Danger", "danger", "light"]];
const PRIORITIES = [["must", "Must-Do"], ["should", "Should-Do"], ["quick", "Quick Win"]];
const RAMP = ["bg", "tint", "border-c", "hue", "fg"];
const FONTS = [["title", "Fraunces", "Headings"], ["label", "Hanken Grotesk", "Interface"], ["eyebrow", "IBM Plex Mono", "Dates"]];
const SPACE = [4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64];
const RADII = [["6", "sm"], ["12", "md"], ["18", "lg"], ["Full", "full"]];
const TASKS = [["Water the plants", true], ["Reply to Priya", true], ["Order printer paper"]];

const Glyph = ({ d, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const CLOSE = "M18 6 6 18M6 6l12 12";
const PLUS = "M12 5v14M5 12h14";
const SPARKLE = "M10 3.5c.5 3.6 2.4 5.5 6 6-3.6.5-5.5 2.4-6 6-.5-3.6-2.4-5.5-6-6 3.6-.5 5.5-2.4 6-6zM18 14.5c.25 1.6 1 2.35 2.5 2.5-1.5.15-2.25.9-2.5 2.5-.25-1.6-1-2.35-2.5-2.5 1.5-.15 2.25-.9 2.5-2.5z";
const Grip = () => (
  <svg className={ds.grip} width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    {[9, 15].flatMap((x) => [6, 12, 18].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.5" />))}
  </svg>
);
const Choice = ({ state = "" }) => <span className={`${ds.choice} ${ds.quick} ${state}`}><Glyph d={PLUS} />Quick Win</span>;

/** Components in the states the product has: [state, specimen]. */
const STATES = [
  [["Primary", <span key="a" className={ds.primary}>Add</span>], ["Focus", <span key="b" className={`${ds.primary} ${ds.ring}`}>Add</span>], ["Disabled", <span key="c" className={`${ds.primary} ${ds.primaryOff}`}>Adding…</span>], ["Secondary", <span key="d" className={ds.secondary}>Not now</span>]],
  [["Default", <Choice key="a" />], ["Selected", <Choice key="b" state={ds.choiceOn} />], ["Disabled", <Choice key="c" state={ds.choiceOff} />]],
  [["Empty", <span key="a" className={`${ds.input} ${ds.placeholder}`}>What’s on your mind?</span>], ["Focus", <span key="b" className={`${ds.input} ${ds.inputFocus}`}>Call the dentist</span>]],
];

const Toast = () => (
  <span className={ds.toast}>
    <span className={ds.badge}><Glyph d={SPARKLE} /></span>
    <span className={ds.toastText}><b>Scheduled for Sun, Jan 31</b><span>AI picked this date from your note</span></span>
    <span className={ds.dismiss}><Glyph d={CLOSE} /></span>
  </span>
);

/** A live specimen of Purrsist's design system. The drawing is inert; the caption describes it to screen readers. */
export default function PurrsistDesignSystem() {
  return (
    <figure className={`${ds.figure} ${fraunces.variable} ${hanken.variable} ${plexMono.variable}`}>
      <div className={ds.board} inert>
        <div className={ds.type}>
          <p className={ds.display}>Today’s To-Dos</p>
          <div className={ds.fonts}>
            {FONTS.map(([role, name, use]) => <span key={role}><b className={ds[role]}>{name}</b><small>{use}</small></span>)}
          </div>
        </div>

        <div className={ds.color}>
          {[...CORE, ...FEEDBACK].map(([name, token, light]) => <span key={token} className={light && ds.light} style={{ background: `var(--${token})` }}>{name}</span>)}
          {PRIORITIES.map(([tone, name]) => (
            <span key={tone} className={`${ds.ramp} ${ds[tone]}`}>
              {RAMP.map((token, i) => <i key={token} style={{ background: `var(--${token})` }}>{i === 0 && name}</i>)}
            </span>
          ))}
        </div>

        <div className={`${ds.tasks} ${ds.quick}`}>
          <div className={ds.module}>
            <span className={ds.moduleHead}><span><b className={ds.title}>Quick Wins</b> <span className={ds.hint}>Small stuff, done fast.</span></span><span className={ds.add}><Glyph d={PLUS} /></span></span>
            {TASKS.map(([task, done]) => (
              <span key={task} className={ds.row}><Grip /><input type="checkbox" checked={!!done} readOnly /><span className={done ? ds.struck : undefined}>{task}</span></span>
            ))}
          </div>
        </div>

        <div className={ds.components}>
          {STATES.map((row, i) => (
            <span key={i} className={i === 2 ? ds.wide : undefined}>
              {row.map(([state, specimen]) => <span key={state}>{specimen}<small>{state}</small></span>)}
            </span>
          ))}
        </div>

        <div className={ds.shape}>
          <span className={ds.radii}>{RADII.map(([size, token]) => <span key={token}><i style={{ borderTopLeftRadius: token === "full" ? 36 : `var(--radius-${token})` }} />{size}</span>)}</span>
          <span className={ds.space}>{SPACE.map((n) => <span key={n}><i style={{ height: n * 0.75 }} />{n}</span>)}</span>
        </div>

        <div className={ds.notice}><Toast /></div>
      </div>
      <figcaption>
        <span className="sr-only">
          Purrsist’s design system in six tiles: the typefaces Fraunces, Hanken Grotesk and IBM Plex Mono; core, feedback and priority colors; a Quick Wins card with open and completed tasks; buttons, priority choices and text inputs in their states; corner and spacing scales; and a notification.{" "}
        </span>
        Drawn with the tokens and component styles from Purrsist’s code.
      </figcaption>
    </figure>
  );
}
