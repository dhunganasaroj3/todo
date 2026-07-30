/* @ds-bundle: {"format":3,"namespace":"LoksewaITOfficerDesignSystem_63ee15","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Chip","sourcePath":"components/core/Chip.jsx"},{"name":"GradientBadge","sourcePath":"components/core/GradientBadge.jsx"},{"name":"Pill","sourcePath":"components/core/Pill.jsx"},{"name":"SectionLabel","sourcePath":"components/core/SectionLabel.jsx"},{"name":"Switch","sourcePath":"components/core/Switch.jsx"},{"name":"OptionRow","sourcePath":"components/feedback/OptionRow.jsx"},{"name":"ProgressBar","sourcePath":"components/feedback/ProgressBar.jsx"},{"name":"ReadinessRing","sourcePath":"components/feedback/ReadinessRing.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"ActionTile","sourcePath":"components/patterns/ActionTile.jsx"},{"name":"ExamHeroCard","sourcePath":"components/patterns/ExamHeroCard.jsx"},{"name":"ListItem","sourcePath":"components/patterns/ListItem.jsx"},{"name":"SearchPill","sourcePath":"components/patterns/SearchPill.jsx"},{"name":"StatBlock","sourcePath":"components/patterns/StatBlock.jsx"}],"sourceHashes":{"components/core/Button.jsx":"8ab80a7fa781","components/core/Card.jsx":"54dec405a0c3","components/core/Chip.jsx":"802dd90c7728","components/core/GradientBadge.jsx":"cb2c09f2ccbe","components/core/Pill.jsx":"5b6ea826f5e1","components/core/SectionLabel.jsx":"054b7f4612b3","components/core/Switch.jsx":"4ed876908526","components/feedback/OptionRow.jsx":"734f05dca1fd","components/feedback/ProgressBar.jsx":"8853905e2fbe","components/feedback/ReadinessRing.jsx":"8548da56712d","components/navigation/NavBar.jsx":"8d9823c3c4bd","components/navigation/Tabs.jsx":"d0c0393169a8","components/patterns/ActionTile.jsx":"bf71ca97a3e1","components/patterns/ExamHeroCard.jsx":"93875dea4f76","components/patterns/ListItem.jsx":"cb349fc6165e","components/patterns/SearchPill.jsx":"246367f00822","components/patterns/StatBlock.jsx":"7e5da002e9d1","ui_kits/loksewa_app/app.jsx":"fa91b6b3d0cc","ui_kits/loksewa_app/data.js":"a8fdcc954b77","ui_kits/loksewa_app/quiz.jsx":"6e0181226817","ui_kits/loksewa_app/screens.jsx":"534f1aa1318d"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LoksewaITOfficerDesignSystem_63ee15 = window.LoksewaITOfficerDesignSystem_63ee15 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the app's primary action control (Material 3).
 *
 * Variants: filled (default), tonal, outlined, text, destructive.
 * Filled uses the indigo primary; tonal uses the primary container.
 */
function Button({
  children,
  variant = "filled",
  size = "md",
  fullWidth = false,
  disabled = false,
  icon = null,
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "8px 16px",
      fontSize: 13,
      minHeight: 36
    },
    md: {
      padding: "11px 24px",
      fontSize: 14,
      minHeight: 44
    },
    lg: {
      padding: "14px 28px",
      fontSize: 15,
      minHeight: 52
    }
  };
  const palettes = {
    filled: {
      background: "var(--primary)",
      color: "var(--on-primary)",
      border: "none"
    },
    tonal: {
      background: "var(--primary-container)",
      color: "var(--on-primary-container)",
      border: "none"
    },
    outlined: {
      background: "transparent",
      color: "var(--primary)",
      border: "1.5px solid var(--outline)"
    },
    text: {
      background: "transparent",
      color: "var(--primary)",
      border: "none"
    },
    destructive: {
      background: "var(--error)",
      color: "#fff",
      border: "none"
    }
  };
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    letterSpacing: "0.1px",
    borderRadius: "var(--radius-pill)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.38 : 1,
    width: fullWidth ? "100%" : "auto",
    transition: "filter .15s ease, transform .05s ease",
    ...sizes[size],
    ...palettes[variant],
    ...style
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: disabled ? undefined : onClick,
    disabled: disabled,
    style: base,
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "scale(0.98)";
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "scale(1)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.filter = "none";
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.filter = "brightness(0.95)";
    }
  }, rest), icon, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — the standard surface container used across the app.
 * Soft elevation, generous 22px radius. `variant="sunken"` swaps
 * to the tonal surface-variant fill (used for inset/info cards).
 */
function Card({
  children,
  variant = "surface",
  onClick,
  padding = 16,
  style = {},
  ...rest
}) {
  const fills = {
    surface: {
      background: "var(--surface-card)",
      boxShadow: "var(--shadow-card)"
    },
    sunken: {
      background: "var(--surface-variant)",
      boxShadow: "none"
    },
    primary: {
      background: "var(--primary-container)",
      boxShadow: "none"
    }
  };
  const base = {
    borderRadius: "var(--radius-card)",
    padding,
    cursor: onClick ? "pointer" : "default",
    transition: "filter .15s ease",
    ...fills[variant],
    ...style
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    style: base,
    onMouseEnter: e => {
      if (onClick) e.currentTarget.style.filter = "brightness(0.98)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.filter = "none";
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Chip.jsx
try { (() => {
/**
 * Chip — a selectable filter chip (Material 3 FilterChip).
 * Toggles between tonal (unselected) and primary-container (selected).
 */
function Chip({
  children,
  selected = false,
  onClick,
  fullWidth = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: fullWidth ? "flex-start" : "center",
      gap: 8,
      width: fullWidth ? "100%" : "auto",
      padding: "9px 14px",
      borderRadius: "var(--radius-chip)",
      fontFamily: "var(--font-sans)",
      fontSize: 14,
      fontWeight: 500,
      cursor: "pointer",
      background: selected ? "var(--primary-container)" : "var(--surface-variant)",
      color: selected ? "var(--on-primary-container)" : "var(--on-surface-variant)",
      border: selected ? "1.5px solid var(--primary)" : "1.5px solid transparent",
      transition: "background .15s ease, border-color .15s ease",
      ...style
    }
  }, selected && /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    style: {
      fontFamily: "Material Symbols Rounded",
      fontSize: 18,
      fontVariationSettings: "'FILL' 1"
    }
  }, "check"), children);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Chip.jsx", error: String((e && e.message) || e) }); }

// components/core/GradientBadge.jsx
try { (() => {
/**
 * GradientBadge — the app's signature rounded-square icon tile filled
 * with a gradient brush. Used on exam cards, learn rows, action tiles.
 * Pass a Material Symbols glyph name OR any node as `icon`.
 */
function GradientBadge({
  icon,
  gradient = "var(--grad-nrb)",
  size = 44,
  style = {}
}) {
  const isGlyph = typeof icon === "string";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: Math.round(size / 3),
      background: gradient,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flex: "none",
      ...style
    }
  }, isGlyph ? /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    style: {
      fontFamily: "Material Symbols Rounded",
      fontSize: Math.round(size * 0.55),
      color: "#fff",
      fontVariationSettings: "'FILL' 1",
      lineHeight: 1
    }
  }, icon) : icon);
}
Object.assign(__ds_scope, { GradientBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/GradientBadge.jsx", error: String((e && e.message) || e) }); }

// components/core/Pill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Pill — a small rounded count/metadata chip (the app's CountPill).
 * Tonal by default; pass `tone` for coloured emphasis.
 */
function Pill({
  children,
  tone = "neutral",
  style = {},
  ...rest
}) {
  const tones = {
    neutral: {
      background: "var(--surface-variant)",
      color: "var(--on-surface-variant)"
    },
    primary: {
      background: "var(--primary-tint)",
      color: "var(--primary)"
    },
    success: {
      background: "var(--green-tint)",
      color: "var(--green)"
    },
    error: {
      background: "var(--red-tint)",
      color: "var(--red)"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      padding: "4px 10px",
      borderRadius: "var(--radius-pill)",
      fontSize: 12,
      fontWeight: 500,
      lineHeight: 1.3,
      ...tones[tone],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Pill.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionLabel.jsx
try { (() => {
/**
 * SectionLabel — the small uppercase, tracked label that sits above
 * grouped content ("CHOOSE YOUR EXAM", "STUDY MATERIAL").
 */
function SectionLabel({
  children,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: "0.4px",
      textTransform: "uppercase",
      color: "var(--on-surface-variant)",
      padding: "4px 0 2px 4px",
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { SectionLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionLabel.jsx", error: String((e && e.message) || e) }); }

// components/core/Switch.jsx
try { (() => {
/**
 * Switch — Material 3 toggle. Controlled via `checked` + `onChange`.
 */
function Switch({
  checked = false,
  onChange,
  disabled = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 52,
      height: 32,
      borderRadius: 999,
      border: checked ? "2px solid var(--primary)" : "2px solid var(--outline)",
      background: checked ? "var(--primary)" : "var(--surface-variant)",
      padding: 0,
      position: "relative",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.38 : 1,
      transition: "background .18s ease, border-color .18s ease"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "50%",
      left: checked ? 26 : 6,
      width: checked ? 20 : 14,
      height: checked ? 20 : 14,
      borderRadius: 999,
      background: checked ? "var(--on-primary)" : "var(--on-surface-variant)",
      transform: "translateY(-50%)",
      transition: "left .18s ease, width .18s ease, height .18s ease"
    }
  }));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Switch.jsx", error: String((e && e.message) || e) }); }

// components/feedback/OptionRow.jsx
try { (() => {
/**
 * OptionRow — an MCQ answer choice with the app's quiz states.
 * state: "idle" | "selected" | "correct" | "wrong". Shows the labelled
 * letter box (A/B/C/D) plus the option text.
 */
function OptionRow({
  label,
  children,
  state = "idle",
  onClick,
  style = {}
}) {
  const map = {
    idle: {
      bg: "var(--surface-variant)",
      border: "transparent"
    },
    selected: {
      bg: "var(--primary-container)",
      border: "var(--primary)"
    },
    correct: {
      bg: "var(--surface-variant)",
      border: "var(--green)"
    },
    wrong: {
      bg: "var(--surface-variant)",
      border: "var(--red)"
    }
  };
  const s = map[state];
  const revealed = state === "correct" || state === "wrong";
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: 14,
      borderRadius: "var(--radius-chip)",
      background: s.bg,
      border: `2px solid ${s.border}`,
      cursor: onClick && !revealed ? "pointer" : "default",
      transition: "background .15s ease, border-color .15s ease",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: "none",
      minWidth: 28,
      height: 28,
      borderRadius: 6,
      background: "var(--primary-tint)",
      color: "var(--primary)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 700,
      fontSize: 14,
      padding: "0 8px"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 14,
      lineHeight: 1.4,
      color: "var(--text-primary)"
    }
  }, children), state === "correct" && /*#__PURE__*/React.createElement(Glyph, {
    name: "check_circle",
    color: "var(--green)"
  }), state === "wrong" && /*#__PURE__*/React.createElement(Glyph, {
    name: "cancel",
    color: "var(--red)"
  }));
}
function Glyph({
  name,
  color
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    style: {
      fontFamily: "Material Symbols Rounded",
      fontSize: 20,
      color,
      fontVariationSettings: "'FILL' 1"
    }
  }, name);
}
Object.assign(__ds_scope, { OptionRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/OptionRow.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ProgressBar.jsx
try { (() => {
/**
 * ProgressBar — the rounded linear track used for quiz progress and the
 * labelled readiness components. `value` is 0..1. When `label` is set it
 * renders the label + percentage row above the bar (Progress screen style),
 * and the fill colour follows the readiness ramp (red/amber/green).
 */
function ProgressBar({
  value = 0,
  label,
  color,
  height = 8,
  style = {}
}) {
  const v = Math.max(0, Math.min(1, value));
  const ramp = v >= 0.7 ? "var(--green)" : v >= 0.4 ? "var(--amber)" : "var(--red)";
  const fill = color || (label ? ramp : "var(--primary)");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 500,
      color: "var(--text-primary)"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 500,
      color: "var(--text-secondary)"
    }
  }, Math.round(v * 100), "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height,
      borderRadius: "var(--radius-bar)",
      background: "var(--outline-variant)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${v * 100}%`,
      height: "100%",
      borderRadius: "var(--radius-bar)",
      background: fill,
      transition: "width .3s ease"
    }
  })));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ReadinessRing.jsx
try { (() => {
/**
 * ReadinessRing — the circular gauge from the Progress screen. Renders a
 * track + filled arc (SVG) with a big percentage and caption in the centre.
 * Fill follows the readiness ramp (red/amber/green).
 */
function ReadinessRing({
  value = 0,
  size = 96,
  stroke = 12,
  caption = "ready"
}) {
  const v = Math.max(0, Math.min(100, value));
  const fill = v >= 70 ? "var(--green)" : v >= 40 ? "var(--amber)" : "var(--red)";
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = v / 100 * c;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: size,
      height: size,
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    style: {
      transform: "rotate(-90deg)"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: "var(--outline-variant)",
    strokeWidth: stroke
  }), /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: fill,
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeDasharray: `${dash} ${c}`
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: size * 0.23,
      fontWeight: 700,
      letterSpacing: "-0.5px",
      color: "var(--text-primary)"
    }
  }, Math.round(v), "%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)"
    }
  }, caption)));
}
Object.assign(__ds_scope, { ReadinessRing });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ReadinessRing.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
/**
 * NavBar — the bottom navigation used across the app's top-level tabs.
 * Selected item gets a pill-shaped primary-container indicator behind its
 * icon. `items` is [{ key, label, icon }]; icon is a Material Symbols name.
 */
function NavBar({
  items = [],
  active,
  onChange,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      background: "var(--surface)",
      borderTop: "1px solid var(--outline)",
      padding: "8px 4px 10px",
      ...style
    }
  }, items.map(it => {
    const selected = it.key === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.key,
      type: "button",
      onClick: () => onChange && onChange(it.key),
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 56,
        height: 30,
        borderRadius: 999,
        background: selected ? "var(--primary-container)" : "transparent",
        transition: "background .18s ease"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-rounded",
      style: {
        fontFamily: "Material Symbols Rounded",
        fontSize: 24,
        color: selected ? "var(--on-primary-container)" : "var(--on-surface-variant)",
        fontVariationSettings: selected ? "'FILL' 1" : "'FILL' 0"
      }
    }, it.icon)), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 500,
        color: selected ? "var(--primary)" : "var(--on-surface-variant)"
      }
    }, it.label));
  }));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
/**
 * Tabs — a scrollable tab row (Material 3 ScrollableTabRow) used on the
 * Model Q&A screen. Active tab gets an indigo underline.
 */
function Tabs({
  tabs = [],
  active = 0,
  onChange,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      overflowX: "auto",
      borderBottom: "1px solid var(--outline)",
      ...style
    }
  }, tabs.map((t, i) => {
    const selected = i === active;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      onClick: () => onChange && onChange(i),
      style: {
        flex: "none",
        background: "none",
        border: "none",
        borderBottom: selected ? "2.5px solid var(--primary)" : "2.5px solid transparent",
        padding: "12px 18px",
        cursor: "pointer",
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: 600,
        color: selected ? "var(--primary)" : "var(--on-surface-variant)",
        whiteSpace: "nowrap",
        transition: "color .15s ease, border-color .15s ease"
      }
    }, t);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/patterns/ActionTile.jsx
try { (() => {
/**
 * ActionTile — a square practice-mode tile (Quiz / Flashcards / Mock / Model).
 * A tinted icon chip over a title + sub-label on a white surface.
 */
function ActionTile({
  icon,
  label,
  sub,
  accent = "var(--primary)",
  onClick,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      background: "var(--surface)",
      borderRadius: "var(--radius-tile)",
      boxShadow: "var(--shadow-card)",
      padding: 14,
      cursor: onClick ? "pointer" : "default",
      display: "flex",
      flexDirection: "column",
      gap: 10,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      background: `color-mix(in srgb, ${accent} 16%, transparent)`,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    style: {
      fontFamily: "Material Symbols Rounded",
      fontSize: 22,
      color: accent,
      fontVariationSettings: "'FILL' 1"
    }
  }, icon)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-primary)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)"
    }
  }, sub)));
}
Object.assign(__ds_scope, { ActionTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/ActionTile.jsx", error: String((e && e.message) || e) }); }

// components/patterns/ExamHeroCard.jsx
try { (() => {
/**
 * ExamHeroCard — the app's signature full-bleed gradient card for an exam
 * track. A white glass badge, title, subtitle, optional "target" pill, and
 * a trailing chevron. `gradient` carries the per-exam identity.
 */
function ExamHeroCard({
  icon = "account_balance",
  title,
  subtitle,
  gradient = "var(--grad-nrb)",
  isTarget = false,
  onClick,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      borderRadius: "var(--radius-card)",
      background: gradient,
      padding: 18,
      color: "#fff",
      cursor: onClick ? "pointer" : "default",
      boxShadow: "var(--shadow-hero)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 46,
      height: 46,
      borderRadius: 15,
      flex: "none",
      background: "linear-gradient(135deg, rgba(255,255,255,0.30), rgba(255,255,255,0.16))",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    style: {
      fontFamily: "Material Symbols Rounded",
      fontSize: 25,
      color: "#fff",
      fontVariationSettings: "'FILL' 1"
    }
  }, icon)), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: "-0.2px"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    style: {
      fontFamily: "Material Symbols Rounded",
      fontSize: 18,
      color: "rgba(255,255,255,0.9)"
    }
  }, "arrow_forward_ios")), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      fontSize: 14,
      lineHeight: 1.45,
      color: "rgba(255,255,255,0.92)"
    }
  }, subtitle), isTarget && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      background: "rgba(255,255,255,0.22)",
      borderRadius: 999,
      padding: "5px 12px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    style: {
      fontFamily: "Material Symbols Rounded",
      fontSize: 15,
      color: "#fff",
      fontVariationSettings: "'FILL' 1"
    }
  }, "school"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600
    }
  }, "Your target exam")));
}
Object.assign(__ds_scope, { ExamHeroCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/ExamHeroCard.jsx", error: String((e && e.message) || e) }); }

// components/patterns/ListItem.jsx
try { (() => {
/**
 * ListItem — a generic tappable row: leading slot (badge/icon), title +
 * optional subtitle, optional trailing node, default chevron. Used for the
 * Learn material rows, settings rows, mock papers, etc.
 */
function ListItem({
  leading,
  title,
  subtitle,
  trailing,
  chevron = true,
  onClick,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      background: "var(--surface)",
      borderRadius: "var(--radius-card)",
      boxShadow: "var(--shadow-card)",
      padding: 16,
      cursor: onClick ? "pointer" : "default",
      ...style
    }
  }, leading, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-primary)"
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, subtitle)), trailing, chevron && !trailing && /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    style: {
      fontFamily: "Material Symbols Rounded",
      fontSize: 22,
      color: "var(--on-surface-variant)"
    }
  }, "chevron_right"));
}
Object.assign(__ds_scope, { ListItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/ListItem.jsx", error: String((e && e.message) || e) }); }

// components/patterns/SearchPill.jsx
try { (() => {
/**
 * SearchPill — the tappable rounded search bar from the Learn screen.
 */
function SearchPill({
  placeholder = "Search all lessons & questions",
  onClick,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      background: "var(--surface-variant)",
      borderRadius: "var(--radius-pill)",
      padding: "14px 18px",
      cursor: onClick ? "pointer" : "text",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    style: {
      fontFamily: "Material Symbols Rounded",
      fontSize: 22,
      color: "var(--on-surface-variant)"
    }
  }, "search"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: "var(--on-surface-variant)"
    }
  }, placeholder));
}
Object.assign(__ds_scope, { SearchPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/SearchPill.jsx", error: String((e && e.message) || e) }); }

// components/patterns/StatBlock.jsx
try { (() => {
/**
 * StatBlock — a centred value-over-label stat, used in the streak card and
 * other summary rows. `value` is rendered in the heavy number style.
 */
function StatBlock({
  value,
  label,
  color = "var(--text-primary)",
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      letterSpacing: "-0.3px",
      color
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 500,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, label));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/StatBlock.jsx", error: String((e && e.message) || e) }); }

// ui_kits/loksewa_app/app.jsx
try { (() => {
// App shell: phone frame, onboarding gate, bottom-nav routing, quiz overlay.
const __DS = window.LoksewaITOfficerDesignSystem_63ee15;
function LoksewaApp() {
  const {
    NavBar
  } = __DS;
  const [onboarded, setOnboarded] = React.useState(false);
  const [tab, setTab] = React.useState("home");
  const [target, setTarget] = React.useState("nrb");
  const [theme, setTheme] = React.useState("light");
  const [quizExam, setQuizExam] = React.useState(null);
  const dark = theme === "dark";
  const screen = (() => {
    if (!onboarded) return /*#__PURE__*/React.createElement(window.OnboardingScreen, {
      onDone: () => setOnboarded(true)
    });
    if (quizExam) return /*#__PURE__*/React.createElement(window.QuizFlow, {
      exam: quizExam,
      onExit: () => setQuizExam(null)
    });
    switch (tab) {
      case "home":
        return /*#__PURE__*/React.createElement(window.HomeScreen, {
          target: target,
          onExam: e => {
            setQuizExam(e);
          }
        });
      case "learn":
        return /*#__PURE__*/React.createElement(window.LearnScreen, null);
      case "practice":
        return /*#__PURE__*/React.createElement(window.PracticeScreen, {
          onQuiz: e => setQuizExam(e)
        });
      case "progress":
        return /*#__PURE__*/React.createElement(window.ProgressScreen, null);
      case "settings":
        return /*#__PURE__*/React.createElement(window.SettingsScreen, {
          target: target,
          setTarget: setTarget,
          theme: theme,
          setTheme: setTheme
        });
      default:
        return null;
    }
  })();
  const showNav = onboarded && !quizExam;
  return /*#__PURE__*/React.createElement("div", {
    className: dark ? "theme-dark" : "",
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      background: "var(--background)",
      color: "var(--on-background)",
      fontFamily: "var(--font-sans)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 30,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 18px",
      flex: "none",
      background: "var(--background)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-label-md",
    style: {
      fontWeight: 600
    }
  }, "9:41"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(window.Glyph, {
    name: "signal_cellular_alt",
    size: 16,
    color: "var(--on-surface-variant)"
  }), /*#__PURE__*/React.createElement(window.Glyph, {
    name: "wifi",
    size: 16,
    color: "var(--on-surface-variant)"
  }), /*#__PURE__*/React.createElement(window.Glyph, {
    name: "battery_full",
    size: 16,
    color: "var(--on-surface-variant)"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0
    }
  }, screen), showNav && /*#__PURE__*/React.createElement(NavBar, {
    active: tab,
    onChange: setTab,
    style: {
      flex: "none"
    },
    items: [{
      key: "home",
      label: "Home",
      icon: "home"
    }, {
      key: "learn",
      label: "Learn",
      icon: "menu_book"
    }, {
      key: "practice",
      label: "Practice",
      icon: "quiz"
    }, {
      key: "progress",
      label: "Progress",
      icon: "insights"
    }, {
      key: "settings",
      label: "Settings",
      icon: "settings"
    }]
  }));
}
Object.assign(window, {
  LoksewaApp
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/loksewa_app/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/loksewa_app/data.js
try { (() => {
// Loksewa IT Officer — UI kit demo data.
// Original study content modelled on the exam structure (no past-paper text).
window.LoksewaData = {
  exams: [{
    id: "nrb",
    code: "NRB_AD_IT",
    icon: "account_balance",
    title: "Assistant Director (IT)",
    org: "Nepal Rastra Bank",
    subtitle: "Nepal Rastra Bank · Papers I, II & III",
    gradient: "var(--grad-nrb)",
    accentA: "var(--accent-nrb-a)",
    accentB: "var(--accent-nrb-b)"
  }, {
    id: "p1",
    code: "LS_CO_P1",
    icon: "workspace_premium",
    title: "Computer Officer — Paper I",
    org: "Lok Sewa Aayog",
    subtitle: "Public Service Commission · General",
    gradient: "var(--grad-p1)",
    accentA: "var(--accent-p1-a)",
    accentB: "var(--accent-p1-b)"
  }, {
    id: "p2",
    code: "LS_CO_P2",
    icon: "menu_book",
    title: "Computer Officer — Paper II",
    org: "Lok Sewa Aayog",
    subtitle: "Public Service Commission · Technical",
    gradient: "var(--grad-p2)",
    accentA: "var(--accent-p2-a)",
    accentB: "var(--accent-p2-b)"
  }],
  // Subjects shown under a Learn drill-down (Paper II technical).
  subjects: [{
    id: "net",
    title: "Computer Networks",
    topics: 8,
    mins: 240
  }, {
    id: "db",
    title: "Database Management",
    topics: 6,
    mins: 180
  }, {
    id: "os",
    title: "Operating Systems",
    topics: 7,
    mins: 210
  }, {
    id: "ds",
    title: "Data Structures & Algorithms",
    topics: 9,
    mins: 300
  }, {
    id: "se",
    title: "Software Engineering",
    topics: 5,
    mins: 150
  }],
  // A short original quiz on networking / DB fundamentals.
  quiz: [{
    stem: "Which layer of the OSI model is responsible for reliable, connection-oriented delivery between hosts?",
    options: [{
      label: "A",
      text: "Network layer"
    }, {
      label: "B",
      text: "Transport layer",
      correct: true
    }, {
      label: "C",
      text: "Data link layer"
    }, {
      label: "D",
      text: "Session layer"
    }],
    explanation: "The **Transport layer** (Layer 4) provides end-to-end reliability; TCP is its connection-oriented protocol."
  }, {
    stem: "In a relational database, a column (or set of columns) that uniquely identifies each row is called a:",
    options: [{
      label: "A",
      text: "Foreign key"
    }, {
      label: "B",
      text: "Candidate index"
    }, {
      label: "C",
      text: "Primary key",
      correct: true
    }, {
      label: "D",
      text: "Composite view"
    }],
    explanation: "A **primary key** uniquely identifies every tuple and cannot be NULL."
  }, {
    stem: "The default subnet mask for a Class C IPv4 address is:",
    options: [{
      label: "A",
      text: "255.0.0.0"
    }, {
      label: "B",
      text: "255.255.0.0"
    }, {
      label: "C",
      text: "255.255.255.0",
      correct: true
    }, {
      label: "D",
      text: "255.255.255.255"
    }],
    explanation: "Class C uses a **/24** prefix → 255.255.255.0, leaving 254 usable host addresses."
  }],
  flashcards: [{
    front: "What does ACID stand for in database transactions?",
    back: "**A**tomicity, **C**onsistency, **I**solation, **D**urability — the guarantees a reliable transaction provides."
  }, {
    front: "Define _throughput_ in networking.",
    back: "The actual rate of successful data delivery over a channel, measured in bits per second."
  }],
  // Progress readiness per exam.
  readiness: [{
    id: "nrb",
    title: "Assistant Director (IT)",
    pct: 72,
    parts: [["Reading", 0.85], ["MCQ accuracy", 0.72], ["MCQ coverage", 0.6], ["Best mock", 0.68], ["Mature cards", 0.55]]
  }, {
    id: "p2",
    title: "Computer Officer — Paper II",
    pct: 38,
    parts: [["Reading", 0.45], ["MCQ accuracy", 0.4], ["MCQ coverage", 0.3], ["Best mock", 0.35], ["Mature cards", 0.28]]
  }],
  weakTopics: [{
    title: "Normalization (3NF/BCNF)",
    subject: "Database Management",
    pct: 34
  }, {
    title: "Subnetting & VLSM",
    subject: "Computer Networks",
    pct: 38
  }, {
    title: "Page replacement",
    subject: "Operating Systems",
    pct: -1
  }],
  mocks: [{
    id: "m1",
    title: "Full Mock · Paper I",
    min: 180,
    marks: 100,
    q: 100,
    exam: "Computer Officer — Paper I"
  }, {
    id: "m2",
    title: "Full Mock · Paper II",
    min: 180,
    marks: 100,
    q: 80,
    exam: "Computer Officer — Paper II",
    resume: true
  }, {
    id: "m3",
    title: "NRB Paper II · Section A",
    min: 60,
    marks: 40,
    q: 40,
    exam: "Assistant Director (IT)"
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/loksewa_app/data.js", error: String((e && e.message) || e) }); }

// ui_kits/loksewa_app/quiz.jsx
try { (() => {
// Interactive quiz flow — setup → question (check/reveal) → results.
const _DS = window.LoksewaITOfficerDesignSystem_63ee15;
function QuizFlow({
  exam,
  onExit
}) {
  const {
    Button,
    OptionRow,
    ProgressBar,
    Card,
    Pill
  } = _DS;
  const D = window.LoksewaData;
  const items = D.quiz;
  const [idx, setIdx] = React.useState(0);
  const [sel, setSel] = React.useState(null);
  const [revealed, setRevealed] = React.useState(false);
  const [score, setScore] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const item = items[idx];
  const correctIdx = item ? item.options.findIndex(o => o.correct) : -1;
  function check() {
    if (sel === null) return;
    setRevealed(true);
    if (items[idx].options[sel].correct) setScore(s => s + 1);
  }
  function next() {
    if (idx + 1 >= items.length) {
      setDone(true);
      return;
    }
    setIdx(i => i + 1);
    setSel(null);
    setRevealed(false);
  }
  if (done) {
    const pct = Math.round(score / items.length * 100);
    const pass = pct >= 40;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 20,
        height: "100%",
        display: "flex",
        flexDirection: "column"
      }
    }, /*#__PURE__*/React.createElement(TopBar, {
      title: "Results",
      onExit: onExit
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "t-title-md t-muted"
    }, exam.title), /*#__PURE__*/React.createElement("div", {
      className: "t-number",
      style: {
        fontSize: 64,
        color: "var(--primary)"
      }
    }, score, "/", items.length), /*#__PURE__*/React.createElement("div", {
      className: "t-title-md t-muted"
    }, pct, "% correct"), /*#__PURE__*/React.createElement(Card, {
      variant: pass ? "sunken" : "sunken",
      padding: 14,
      style: {
        marginTop: 14,
        background: pass ? "var(--green-tint)" : "var(--red-tint)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        color: pass ? "var(--green)" : "var(--red)"
      }
    }, pass ? "PASS — above the 40% mark" : "Below pass mark. Keep practising."))), /*#__PURE__*/React.createElement(Button, {
      fullWidth: true,
      onClick: onExit
    }, "Done"));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      height: "100%",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Quiz",
    onExit: onExit
  }), /*#__PURE__*/React.createElement(ProgressBar, {
    value: idx / items.length
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      margin: "6px 0 12px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-label-md t-muted"
  }, idx + 1, " / ", items.length), /*#__PURE__*/React.createElement("span", {
    className: "t-label-md t-muted"
  }, "Score: ", score)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: "auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-title-md",
    style: {
      marginBottom: 16,
      lineHeight: 1.4
    }
  }, item.stem), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, item.options.map((o, i) => {
    let state = "idle";
    if (revealed) {
      if (i === correctIdx) state = "correct";else if (i === sel) state = "wrong";
    } else if (i === sel) state = "selected";
    return /*#__PURE__*/React.createElement(OptionRow, {
      key: i,
      label: o.label,
      state: state,
      onClick: revealed ? undefined : () => setSel(i)
    }, o.text);
  })), revealed && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-title-sm",
    style: {
      color: sel === correctIdx ? "var(--green)" : "var(--red)",
      marginBottom: 8
    }
  }, sel === correctIdx ? "Correct  +1" : "Incorrect  −0.25"), /*#__PURE__*/React.createElement(Card, {
    variant: "sunken",
    padding: 12
  }, /*#__PURE__*/React.createElement(Markdown, {
    text: item.explanation
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 12
    }
  }, !revealed ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "outlined",
    onClick: next,
    style: {
      flex: 1
    }
  }, "Skip"), /*#__PURE__*/React.createElement(Button, {
    onClick: check,
    disabled: sel === null,
    style: {
      flex: 2
    }
  }, "Check")) : /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    onClick: next
  }, idx + 1 >= items.length ? "See results" : "Next")));
}
function TopBar({
  title,
  onExit
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onExit,
    style: {
      border: "none",
      background: "none",
      cursor: "pointer",
      padding: 4,
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement(window.Glyph, {
    name: "close",
    size: 24,
    color: "var(--on-surface-variant)"
  })), /*#__PURE__*/React.createElement("span", {
    className: "t-title-md"
  }, title));
}

// Tiny markdown: **bold**, _italic_, `code`.
function Markdown({
  text
}) {
  const html = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/_(.+?)_/g, "<em>$1</em>").replace(/`(.+?)`/g, '<code style="font-family:var(--font-mono);background:var(--surface);padding:1px 5px;border-radius:5px;font-size:13px">$1</code>');
  return /*#__PURE__*/React.createElement("span", {
    className: "t-body-md",
    dangerouslySetInnerHTML: {
      __html: html
    }
  });
}
Object.assign(window, {
  QuizFlow
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/loksewa_app/quiz.jsx", error: String((e && e.message) || e) }); }

// ui_kits/loksewa_app/screens.jsx
try { (() => {
// Loksewa IT Officer — top-level tab screens.
// Components come from the design-system bundle (window namespace), composed here.
const DS = window.LoksewaITOfficerDesignSystem_63ee15;
const {
  Button,
  Card,
  Chip,
  GradientBadge,
  Pill,
  SectionLabel,
  Switch,
  ProgressBar,
  ReadinessRing,
  NavBar,
  Tabs,
  ExamHeroCard,
  ActionTile,
  SearchPill,
  ListItem,
  StatBlock
} = DS;
const D = window.LoksewaData;
function Glyph({
  name,
  size = 22,
  color = "var(--on-surface-variant)",
  fill = 0,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    style: {
      fontFamily: "Material Symbols Rounded",
      fontSize: size,
      color,
      fontVariationSettings: `'FILL' ${fill}`,
      lineHeight: 1,
      ...style
    }
  }, name);
}
function ScreenHead({
  title,
  sub
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-headline-lg",
    style: {
      color: "var(--on-background)"
    }
  }, title), sub && /*#__PURE__*/React.createElement("div", {
    className: "t-body-md t-muted"
  }, sub));
}

// ---------------- Onboarding ----------------
function OnboardingScreen({
  onDone
}) {
  const [sel, setSel] = React.useState("nrb");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: "flex",
      flexDirection: "column",
      height: "100%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 12
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "t-display",
    style: {
      color: "var(--on-background)"
    }
  }, "Welcome \uD83D\uDC4B"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "t-body-lg t-muted"
  }, "Your offline study companion for Nepal's government IT exams \u2014 reading, flashcards, quizzes, mock tests and model answers, all in one place."), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 24
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "t-title-md"
  }, "Which exam are you preparing for?"), /*#__PURE__*/React.createElement("div", {
    className: "t-body-sm t-muted",
    style: {
      marginTop: 2
    }
  }, "You can change this any time in Settings."), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10,
      flex: 1
    }
  }, D.exams.map(e => /*#__PURE__*/React.createElement(ExamChoice, {
    key: e.id,
    exam: e,
    selected: sel === e.id,
    onClick: () => setSel(e.id)
  }))), /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    size: "lg",
    onClick: onDone
  }, "Start studying"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6
    }
  }), /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    variant: "text",
    onClick: onDone
  }, "Skip \u2014 explore all exams"));
}
function ExamChoice({
  exam,
  selected,
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: 16,
      cursor: "pointer",
      borderRadius: "var(--radius-card)",
      background: selected ? "var(--primary-container)" : "var(--surface-variant)",
      border: selected ? "1.5px solid var(--primary)" : "1.5px solid transparent"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: 999,
      flex: "none",
      border: `2px solid ${selected ? "var(--primary)" : "var(--outline)"}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, selected && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: 999,
      background: "var(--primary)"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "t-title-sm"
  }, exam.title), /*#__PURE__*/React.createElement("div", {
    className: "t-body-sm t-muted"
  }, exam.org)));
}

// ---------------- Home ----------------
function HomeScreen({
  target,
  onExam
}) {
  return /*#__PURE__*/React.createElement(ScrollArea, null, /*#__PURE__*/React.createElement(ScreenHead, {
    title: "Loksewa IT Officer",
    sub: "Your offline path to Nepal's top IT jobs"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  }), /*#__PURE__*/React.createElement(SectionLabel, null, "Choose your exam"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14,
      marginTop: 6
    }
  }, D.exams.map(e => /*#__PURE__*/React.createElement(ExamHeroCard, {
    key: e.id,
    icon: e.icon,
    title: e.title,
    subtitle: e.subtitle,
    gradient: e.gradient,
    isTarget: e.id === target,
    onClick: () => onExam(e)
  }))));
}

// ---------------- Learn ----------------
function LearnScreen() {
  return /*#__PURE__*/React.createElement(ScrollArea, null, /*#__PURE__*/React.createElement(ScreenHead, {
    title: "Learn"
  }), /*#__PURE__*/React.createElement(SearchPill, {
    style: {
      margin: "10px 0 6px"
    }
  }), /*#__PURE__*/React.createElement(SectionLabel, null, "Study material"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
      marginTop: 6
    }
  }, D.exams.map(e => /*#__PURE__*/React.createElement(ListItem, {
    key: e.id,
    leading: /*#__PURE__*/React.createElement(GradientBadge, {
      icon: "menu_book",
      gradient: e.gradient,
      size: 42
    }),
    title: e.title,
    subtitle: e.org
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 18
    }
  }), /*#__PURE__*/React.createElement(SectionLabel, null, "Computer Officer \u2014 Paper II \xB7 subjects"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10,
      marginTop: 6
    }
  }, D.subjects.map(s => /*#__PURE__*/React.createElement(ListItem, {
    key: s.id,
    leading: /*#__PURE__*/React.createElement(GradientBadge, {
      icon: "folder_open",
      gradient: "var(--grad-p2)",
      size: 40
    }),
    title: s.title,
    subtitle: `${s.topics} topics · ~${Math.round(s.mins / 60)} h`,
    trailing: /*#__PURE__*/React.createElement(Pill, null, s.topics)
  }))));
}

// ---------------- Practice ----------------
function PracticeScreen({
  onQuiz
}) {
  return /*#__PURE__*/React.createElement(ScrollArea, null, /*#__PURE__*/React.createElement(ScreenHead, {
    title: "Practice",
    sub: "Drill, test, and review \u2014 pick a mode"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6
    }
  }), D.exams.map(e => /*#__PURE__*/React.createElement("div", {
    key: e.id,
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 999,
      background: e.gradient
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "t-title-md"
  }, e.title)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(ActionTile, {
    icon: "quiz",
    label: "Quiz",
    sub: "Instant MCQ",
    accent: e.accentA,
    onClick: () => onQuiz(e)
  }), /*#__PURE__*/React.createElement(ActionTile, {
    icon: "style",
    label: "Flashcards",
    sub: "Spaced review",
    accent: e.accentB,
    onClick: () => onQuiz(e)
  }), /*#__PURE__*/React.createElement(ActionTile, {
    icon: "timer",
    label: "Mock test",
    sub: "Full timed paper",
    accent: e.accentA,
    onClick: () => onQuiz(e)
  }), /*#__PURE__*/React.createElement(ActionTile, {
    icon: "list_alt",
    label: "Model Q&A",
    sub: "Written answers",
    accent: e.accentB,
    onClick: () => onQuiz(e)
  })))));
}

// ---------------- Progress ----------------
function ProgressScreen() {
  return /*#__PURE__*/React.createElement(ScrollArea, null, /*#__PURE__*/React.createElement(ScreenHead, {
    title: "Progress"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  }), /*#__PURE__*/React.createElement(Card, {
    variant: "primary",
    padding: 16,
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-evenly"
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    value: "\uD83D\uDD25 7",
    label: "day streak"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "21",
    label: "best streak"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "34",
    label: "days studied"
  }))), D.readiness.map(r => /*#__PURE__*/React.createElement(Card, {
    key: r.id,
    variant: "sunken",
    padding: 16,
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-title-md",
    style: {
      marginBottom: 12
    }
  }, r.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(ReadinessRing, {
    value: r.pct
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, r.parts.map(([label, frac]) => /*#__PURE__*/React.createElement(ProgressBar, {
    key: label,
    value: frac,
    label: label
  })))), /*#__PURE__*/React.createElement("div", {
    className: "t-label-lg",
    style: {
      margin: "16px 0 8px"
    }
  }, "Focus areas"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, D.weakTopics.map(w => /*#__PURE__*/React.createElement("div", {
    key: w.title,
    style: {
      display: "flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-body-md"
  }, w.title), /*#__PURE__*/React.createElement("div", {
    className: "t-label-sm t-muted"
  }, w.subject)), /*#__PURE__*/React.createElement("span", {
    className: "t-label-lg",
    style: {
      color: w.pct < 0 ? "var(--on-surface-variant)" : w.pct < 40 ? "var(--red)" : "var(--amber)"
    }
  }, w.pct < 0 ? "Not started" : `${w.pct}%`)))))));
}

// ---------------- Settings ----------------
function SettingsScreen({
  target,
  setTarget,
  theme,
  setTheme
}) {
  const [neg, setNeg] = React.useState(true);
  const [dynamic, setDynamic] = React.useState(false);
  return /*#__PURE__*/React.createElement(ScrollArea, null, /*#__PURE__*/React.createElement(ScreenHead, {
    title: "Settings"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  }), /*#__PURE__*/React.createElement(Card, {
    variant: "sunken",
    padding: 16,
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-title-md"
  }, "Target exam"), /*#__PURE__*/React.createElement("div", {
    className: "t-body-sm t-muted",
    style: {
      marginBottom: 12
    }
  }, "Used to focus reminders and progress."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, D.exams.map(e => /*#__PURE__*/React.createElement(Chip, {
    key: e.id,
    fullWidth: true,
    selected: target === e.id,
    onClick: () => setTarget(e.id)
  }, e.title)))), /*#__PURE__*/React.createElement(Card, {
    variant: "sunken",
    padding: 16,
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-title-md",
    style: {
      marginBottom: 12
    }
  }, "Appearance"), /*#__PURE__*/React.createElement("div", {
    className: "t-label-lg",
    style: {
      marginBottom: 6
    }
  }, "Theme"), /*#__PURE__*/React.createElement(SegMented, {
    value: theme,
    onChange: setTheme,
    options: [["system", "System"], ["light", "Light"], ["dark", "Dark"]]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  }), /*#__PURE__*/React.createElement(SettingRow, {
    title: "Dynamic color",
    sub: "Match your wallpaper palette (Android 12+)",
    checked: dynamic,
    onChange: setDynamic
  })), /*#__PURE__*/React.createElement(Card, {
    variant: "sunken",
    padding: 16
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-title-md",
    style: {
      marginBottom: 12
    }
  }, "Study"), /*#__PURE__*/React.createElement(SettingRow, {
    title: "Negative marking",
    sub: "Apply the real exam penalty for wrong answers",
    checked: neg,
    onChange: setNeg
  })));
}
function SettingRow({
  title,
  sub,
  checked,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-body-lg"
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "t-body-sm t-muted"
  }, sub)), /*#__PURE__*/React.createElement(Switch, {
    checked: checked,
    onChange: onChange
  }));
}
function SegMented({
  value,
  onChange,
  options
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      border: "1.5px solid var(--outline)",
      borderRadius: 999,
      overflow: "hidden"
    }
  }, options.map(([key, label], i) => {
    const on = value === key;
    return /*#__PURE__*/React.createElement("button", {
      key: key,
      type: "button",
      onClick: () => onChange(key),
      style: {
        flex: 1,
        padding: "9px 0",
        border: "none",
        cursor: "pointer",
        borderLeft: i ? "1.5px solid var(--outline)" : "none",
        fontFamily: "var(--font-sans)",
        fontSize: 13,
        fontWeight: 600,
        background: on ? "var(--primary-container)" : "transparent",
        color: on ? "var(--on-primary-container)" : "var(--on-surface-variant)"
      }
    }, label);
  }));
}
function ScrollArea({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      overflowY: "auto",
      padding: "14px 16px 16px"
    }
  }, children);
}
Object.assign(window, {
  Glyph,
  OnboardingScreen,
  HomeScreen,
  LearnScreen,
  PracticeScreen,
  ProgressScreen,
  SettingsScreen,
  ScrollArea
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/loksewa_app/screens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.GradientBadge = __ds_scope.GradientBadge;

__ds_ns.Pill = __ds_scope.Pill;

__ds_ns.SectionLabel = __ds_scope.SectionLabel;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.OptionRow = __ds_scope.OptionRow;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.ReadinessRing = __ds_scope.ReadinessRing;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.ActionTile = __ds_scope.ActionTile;

__ds_ns.ExamHeroCard = __ds_scope.ExamHeroCard;

__ds_ns.ListItem = __ds_scope.ListItem;

__ds_ns.SearchPill = __ds_scope.SearchPill;

__ds_ns.StatBlock = __ds_scope.StatBlock;

})();
