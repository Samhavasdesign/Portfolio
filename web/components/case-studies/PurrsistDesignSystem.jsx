import Image from "next/image";
import { Fraunces, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import ds from "./purrsistDesignSystem.module.css";

// Purrsist's own typefaces, loaded only when this section uses them
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: "600", preload: false });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], weight: ["400", "500", "600"], preload: false });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: "500", preload: false });

/* Everything below mirrors Purrsist's code: tokens.css, button, add-to-backlog, daily-dashboard and scheduled-toast. */

const CORE = [["Background", "background"], ["Surface", "surface"], ["Accent soft", "accent-soft"], ["Accent", "accent"], ["Muted", "muted"], ["Foreground", "foreground"]];
const FEEDBACK = [["Success", "success"], ["Warning", "warning"], ["Danger", "danger"]];
const TYPE = [
  ["title", "Must-Dos", "Title", "Fraunces 600, 20px"],
  ["body", "It’s at the top of Today", "Body", "Hanken Grotesk 400, 16px"],
  ["label", "Promote to today", "Label", "Hanken Grotesk 600, 14px"],
  ["eyebrow", "Mon 28", "Eyebrow", "Plex Mono 500, 11.5px"],
];
const SPACE = [4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64];
const RADII = [["6", "sm"], ["12", "md"], ["18", "lg"], ["Full", "full"]];
const PRIORITIES = [
  ["must", "Must-Dos", "Hot tickets.", [["Send the Q1 proposal"]]],
  ["should", "Should-Dos", "Medium urgency.", [["Book a dentist appointment", true], ["Outline the workshop deck"]]],
  ["quick", "Quick Wins", "Small stuff, done fast.", [["Water the plants", true], ["Reply to Priya", true], ["Order printer paper"]]],
];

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
const Check = ({ on, focus, disabled }) => <input type="checkbox" checked={!!on} disabled={disabled} readOnly className={focus ? ds.ring : undefined} />;
const Habit = ({ on, focus, disabled }) => (
  <span className={`${ds.row} ${ds.support}`}><Check on={on} focus={focus} disabled={disabled} /><span className={on ? ds.struck : undefined}>Stretch</span></span>
);
const Choice = ({ tone = "quick", children = "Quick Win", state }) => <span className={`${ds.choice} ${ds[tone]} ${state ? ds[state] : ""}`}><Glyph d={PLUS} />{children}</span>;

/** One line per component: [state, specimen]. Only states the product has are listed. */
const COMPONENTS = [
  ["Primary button", [["Default", <span key="a" className={ds.primary}>Add</span>], ["Focus", <span key="b" className={`${ds.primary} ${ds.ring}`}>Add</span>], ["Disabled", <span key="c" className={`${ds.primary} ${ds.primaryOff}`}>Adding…</span>]]],
  ["Secondary button", [["Default", <span key="a" className={ds.secondary}>Not now</span>], ["Hover", <span key="b" className={`${ds.secondary} ${ds.secondaryHover}`}>Not now</span>], ["Focus", <span key="c" className={`${ds.secondary} ${ds.ring}`}>Not now</span>], ["Disabled", <span key="d" className={`${ds.secondary} ${ds.secondaryOff}`}>Not now</span>]]],
  ["Priority choice", [["Default", <Choice key="a" />], ["Hover", <Choice key="b" state="choiceHover" />], ["Focus", <Choice key="c" state="ring" />], ["Selected", <Choice key="d" state="choiceOn" />], ["Disabled", <Choice key="e" state="choiceOff" />]]],
  ["Habit", [["Default", <Habit key="a" />], ["Focus", <Habit key="b" focus />], ["Completed", <Habit key="c" on />], ["Disabled", <Habit key="d" disabled />]]],
  ["Text input", [["Default", <span key="a" className={`${ds.input} ${ds.placeholder}`}>What’s on your mind?</span>], ["Focus", <span key="b" className={`${ds.input} ${ds.inputFocus}`}>Call the dentist</span>]], true],
];

const Toast = () => (
  <span className={ds.toast}>
    <span className={ds.badge}><Glyph d={SPARKLE} /></span>
    <span className={ds.toastText}><b>Scheduled for Sun, Jan 31</b><span>AI picked this date from your note</span></span>
    <span className={ds.dismiss}><Glyph d={CLOSE} /></span>
  </span>
);

const Swatches = ({ colors }) => (
  <span className={ds.swatches}>
    {colors.map(([name, token]) => <span key={token}><i style={{ background: `var(--${token})` }} />{name}</span>)}
  </span>
);

/** A live specimen of Purrsist's design system. The drawing is inert; the caption describes it to screen readers. */
export default function PurrsistDesignSystem() {
  return (
    <figure className={`${ds.figure} ${fraunces.variable} ${hanken.variable} ${plexMono.variable}`}>
      <div className={ds.board} inert>
        <div className={ds.foundations}>
          <div className={ds.type}>
            <Image src="/images/lab/purrsist-logo.svg" alt="" width={1534} height={477} unoptimized className={ds.logo} />
            <p className={ds.display}>Today’s To-Dos</p>
            <p className={ds.spec}>Display<span>Fraunces 600, 32–40px</span></p>
            {TYPE.map(([role, sample, name, spec]) => (
              <div key={role} className={ds.role}>
                <span className={ds[role]}>{sample}</span>
                <span className={ds.spec}>{name}<span>{spec}</span></span>
              </div>
            ))}
          </div>
          <div className={ds.tokens}>
            <div><p className={ds.eyebrow}>Color</p><Swatches colors={CORE} /><Swatches colors={FEEDBACK} /></div>
            <div>
              <p className={ds.eyebrow}>Radius</p>
              <span className={ds.radii}>{RADII.map(([size, token]) => <span key={token}><i style={{ borderTopLeftRadius: token === "full" ? 44 : `var(--radius-${token})` }} />{size}</span>)}</span>
            </div>
            <div>
              <p className={ds.eyebrow}>Spacing</p>
              <span className={ds.space}>{SPACE.map((n) => <span key={n}><i style={{ height: n }} />{n}</span>)}</span>
            </div>
          </div>
        </div>

        <div className={ds.priorities}>
          {PRIORITIES.map(([tone, name, hint, tasks]) => (
            <div key={tone} className={ds[tone]}>
              <div className={ds.module}>
                <span className={ds.moduleHead}><span><b className={ds.title}>{name}</b> <span className={ds.hint}>{hint}</span></span><span className={ds.add}><Glyph d={PLUS} /></span></span>
                {tasks.map(([task, done]) => (
                  <span key={task} className={ds.row}><Grip /><Check on={done} /><span className={done ? ds.struck : undefined}>{task}</span></span>
                ))}
              </div>
              <span className={ds.ramp}>{[["bg"], ["tint"], ["border", "border-c"], ["hue"], ["fg"]].map(([step, token = step]) => <span key={step}><i style={{ background: `var(--${token})` }} />{step}</span>)}</span>
            </div>
          ))}
        </div>

        <div className={ds.components}>
          {COMPONENTS.map(([name, states, wide]) => (
            <div key={name} className={wide ? ds.wide : undefined}>
              <p className={ds.label}>{name}</p>
              <span className={ds.states}>{states.map(([state, specimen]) => <span key={state}><span>{specimen}</span><small>{state}</small></span>)}</span>
            </div>
          ))}
        </div>

        <div className={ds.responsive}>
          <div>
            <span className={ds.desktop}><Toast /></span>
            <small>Desktop: notifications sit bottom right</small>
          </div>
          <div>
            <span className={ds.phone}><Toast /></span>
            <small>iPhone: a banner across the top</small>
          </div>
        </div>
      </div>
      <figcaption>
        <span className="sr-only">
          Purrsist’s design system on its cream background: the typefaces Fraunces, Hanken Grotesk and IBM Plex Mono; core, feedback and priority colors; corner and spacing scales; Must-Do, Should-Do and Quick Win cards with open and completed tasks; and buttons, priority choices, habits, text inputs and notifications in each of their states.{" "}
        </span>
        Drawn with the tokens and component styles from Purrsist’s code.
      </figcaption>
    </figure>
  );
}
