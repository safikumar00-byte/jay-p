"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type ClipboardEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  animate,
  motion,
  motionValue,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import "./CodeSlots.css";

type CodeSlotStatus = "idle" | "error" | "success";

interface CodeSlotsProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (code: string) => void;
  onComplete?: (code: string) => void;
  status?: CodeSlotStatus;
  mask?: boolean;
  caret?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  accentColor?: string;
  inkColor?: string;
  slotColor?: string;
  digitColor?: string;
  dangerColor?: string;
  slotSize?: number;
  gap?: number;
  radius?: number;
  bounce?: number;
  settle?: number;
  rise?: number;
  cascade?: number;
  ariaLabel?: string;
  className?: string;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const CHECK_RISE = 6;
const SINK_FADE = 0.6;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const digitsOf = (raw: string | undefined) =>
  String(raw ?? "").replace(/\D/g, "");
const toSlots = (raw: string | undefined, length: number) => {
  const digits = digitsOf(raw).slice(0, length);
  return Array.from({ length }, (_, index) => digits[index] ?? "");
};
const firstEmptyOf = (slots: string[]) => {
  const index = slots.indexOf("");
  return index === -1 ? slots.length - 1 : index;
};
const isFull = (slots: string[]) => slots.every(Boolean);

export default function CodeSlots({
  length = 6,
  value,
  defaultValue = "",
  onChange,
  onComplete,
  status = "idle",
  mask = false,
  caret = true,
  disabled = false,
  autoFocus = false,
  accentColor = "#76dcb4",
  inkColor = "#f5f5f5",
  slotColor = "#171719",
  digitColor = "#fafafa",
  dangerColor = "#ff8585",
  slotSize = 44,
  gap = 5,
  radius = 12,
  bounce = 0.2,
  settle = 0.3,
  rise = 8,
  cascade = 20,
  ariaLabel = "One-time code",
  className = "",
}: CodeSlotsProps) {
  const uid = useId();
  const reduce = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [slots, setSlots] = useState(() =>
    toSlots(value ?? defaultValue, length)
  );
  const [active, setActive] = useState(() => firstEmptyOf(slots));
  const [focused, setFocused] = useState(false);
  const [veiled, setVeiled] = useState(status === "success");
  const activeMv = useMotionValue(active);
  const openMv = useMotionValue(status === "success" ? 1 : 0);
  const checkMv = useMotionValue(status === "success" ? 1 : 0);
  const glide = useRef(new Set<number>());
  const target = useRef<Array<number | undefined>>([]);
  const draining = useRef(false);
  const statusRef = useRef(status);
  const previousStatusRef = useRef(status);
  const emitted = useRef(digitsOf(value ?? defaultValue).slice(0, length));
  const slotsRef = useRef(slots);
  const live = useRef({ settle, bounce, cascade, reduce });

  useEffect(() => {
    live.current = { settle, bounce, cascade, reduce };
  }, [settle, bounce, cascade, reduce]);

  const mvs = useMemo(
    () =>
      Array.from({ length }, (_, index) =>
        motionValue(slots[index] ? 1 : 0)
      ),
    [length] // eslint-disable-line react-hooks/exhaustive-deps
  );
  const shake = useMotionValue(0);
  const pitch = slotSize + gap;
  const height = Math.round(slotSize * 1.18);

  const drive = useCallback(
    (index: number, to: number, delayMs = 0) => {
      const mv = mvs[index];
      if (!mv) return;
      target.current[index] = to;
      if (live.current.reduce) {
        mv.jump(to);
        return;
      }
      animate(mv, to, {
        type: "spring",
        duration: live.current.settle,
        bounce: live.current.bounce,
        delay: delayMs / 1000,
      });
    },
    [mvs]
  );

  const land = useCallback(
    (index: number, delayMs = 0) => {
      if (mvs[index].get() > 0) mvs[index].jump(0);
      drive(index, 1, delayMs);
    },
    [mvs, drive]
  );

  const moveActive = useCallback(
    (next: number, crossed: number[]) => {
      crossed.forEach((index) => glide.current.add(index));
      activeMv.jump(next);
      setActive(next);
    },
    [activeMv]
  );

  const jumpActive = useCallback(
    (next: number) => {
      glide.current.clear();
      activeMv.jump(next);
      setActive(next);
    },
    [activeMv]
  );

  const caretX = useTransform(() => {
    const current = activeMv.get();
    let x = current;
    for (let index = 0; index < mvs.length; index += 1) {
      const heightValue = clamp01(mvs[index].get());
      if (!glide.current.has(index)) continue;
      const to = target.current[index];
      if (to === undefined || heightValue === clamp01(to)) {
        glide.current.delete(index);
        continue;
      }
      x += index < current ? heightValue - 1 : heightValue;
    }
    return Math.min(Math.max(x, 0), mvs.length - 1);
  });
  const caretLeft = useTransform(
    caretX,
    (x) =>
      `calc((100% + var(--cs-gap)) * ${(x + 0.5) / length} - var(--cs-gap) / 2 - 0.75px)`
  );
  const cellsOpacity = useTransform(openMv, [0, 0.52, 1], [1, 1, 0]);
  const cellGap = useTransform(openMv, (value) =>
    `calc(var(--cs-gap) * ${1 - clamp01(value)})`
  );
  const checkTransform = useTransform(
    checkMv,
    (value) =>
      `translateY(${(1 - value) * CHECK_RISE}px) scale(${0.85 + 0.15 * Math.max(value, 0)})`
  );
  const checkOpacity = useTransform(checkMv, clamp01);

  const commit = useCallback(
    (next: string[]) => {
      const prev = slotsRef.current;
      slotsRef.current = next;
      setSlots(next);
      const code = next.join("");
      emitted.current = code;
      onChange?.(code);
      if (!isFull(prev) && isFull(next)) onComplete?.(code);
    },
    [onChange, onComplete]
  );

  const insert = useCallback(
    (raw: string, from = active) => {
      if (isFull(slotsRef.current)) return;
      const digits = digitsOf(raw);
      if (!digits) return;
      const next = [...slotsRef.current];
      const crossed: number[] = [];
      const step = reduce ? 0 : cascade;
      let index = from;
      for (const char of digits) {
        if (index >= length) break;
        next[index] = char;
        land(index, (index - from) * step);
        crossed.push(index);
        index += 1;
      }
      if (!crossed.length) return;
      commit(next);
      moveActive(Math.min(index, length - 1), crossed);
    },
    [active, reduce, cascade, length, land, commit, moveActive]
  );

  const clearSlot = useCallback(
    (index: number, stepBack = false) => {
      if (!slotsRef.current[index]) {
        if (stepBack) jumpActive(index);
        return;
      }
      const next = [...slotsRef.current];
      next[index] = "";
      drive(index, 0);
      commit(next);
      if (stepBack) moveActive(index, [index]);
    },
    [drive, commit, jumpActive, moveActive]
  );

  const busy = disabled || status === "success";
  const backspace = () => {
    if (slots[active]) clearSlot(active);
    else if (active > 0) clearSlot(active - 1, true);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (busy || draining.current || event.metaKey || event.ctrlKey || event.altKey)
      return;
    const key = event.key;
    if (/^[0-9]$/.test(key)) {
      event.preventDefault();
      insert(key);
    } else if (key === "Backspace") {
      event.preventDefault();
      backspace();
    } else if (key === "Delete") {
      event.preventDefault();
      clearSlot(active);
    } else if (key === "ArrowLeft") {
      event.preventDefault();
      jumpActive(Math.max(active - 1, 0));
    } else if (key === "ArrowRight") {
      event.preventDefault();
      jumpActive(Math.min(active + 1, length - 1));
    } else if (key === "Home") {
      event.preventDefault();
      jumpActive(0);
    } else if (key === "End") {
      event.preventDefault();
      jumpActive(length - 1);
    }
  };
  const onPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    if (busy || draining.current) return;
    event.preventDefault();
    const digits = digitsOf(event.clipboardData.getData("text"));
    insert(digits, digits.length >= length ? 0 : active);
  };
  const onInput = (event: ChangeEvent<HTMLInputElement>) => {
    if (busy || draining.current) return;
    const native = event.nativeEvent as InputEvent;
    if (native.inputType === "deleteContentBackward") return backspace();
    if (native.inputType === "deleteContentForward") return clearSlot(active);
    const digits = digitsOf(native.data ?? event.target.value);
    insert(digits, digits.length >= length ? 0 : active);
  };
  const onRowMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    event.preventDefault();
    const row = rowRef.current;
    if (row && !draining.current && status !== "success") {
      const rect = row.getBoundingClientRect();
      const zoom = rect.width / (row.offsetWidth || rect.width) || 1;
      const slotPitch = (row.offsetWidth + gap) / length;
      const index = Math.floor(
        ((event.clientX - rect.left) / zoom + gap / 2) / slotPitch
      );
      jumpActive(
        Math.max(0, Math.min(index, firstEmptyOf(slotsRef.current)))
      );
    }
    inputRef.current?.focus();
  };

  useLayoutEffect(() => {
    glide.current.clear();
    target.current = [];
    const next = slotsRef.current.map((char) => char ?? "");
    slotsRef.current = next;
    setSlots(next);
    jumpActive(firstEmptyOf(next));
    const code = next.join("");
    if (code !== emitted.current) {
      emitted.current = code;
      onChange?.(code);
    }
  }, [length, jumpActive, onChange]);

  useLayoutEffect(() => {
    if (value === undefined) return;
    const clean = digitsOf(value).slice(0, length);
    if (clean === emitted.current) return;
    emitted.current = clean;
    const prev = slotsRef.current;
    const next = toSlots(clean, length);
    const hidden = statusRef.current === "success";
    const landing: number[] = [];
    const leaving: number[] = [];
    next.forEach((char, index) => {
      if (char === prev[index]) return;
      (char ? landing : leaving).push(index);
    });
    const step =
      live.current.reduce || hidden ? 0 : live.current.cascade;
    landing.forEach((index, position) => land(index, position * step));
    leaving.reverse().forEach((index, position) => {
      if (hidden) {
        target.current[index] = 0;
        mvs[index].jump(0);
      } else drive(index, 0, position * step);
    });
    slotsRef.current = next;
    setSlots(next);
    moveActive(firstEmptyOf(next), [...landing, ...leaving]);
    if (!isFull(prev) && isFull(next)) onComplete?.(clean);
  }, [value, length, land, drive, mvs, moveActive, onComplete]);

  useLayoutEffect(() => {
    const success = status === "success";
    statusRef.current = status;
    const goal = success ? 1 : 0;
    if (reduce || (openMv.get() === goal && checkMv.get() === goal)) {
      openMv.jump(goal);
      checkMv.jump(goal);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVeiled(success);
      return;
    }
    setVeiled(true);
    const check = animate(
      checkMv,
      goal,
      success
        ? { type: "spring", duration: 0.36, bounce: live.current.bounce, delay: 0.22 }
        : { duration: 0.12, ease: EASE_OUT }
    );
    const merge = animate(openMv, goal, {
      duration: success ? 0.34 : 0.22,
      ease: success ? [0.4, 0, 0.2, 1] : EASE_OUT,
      delay: success ? 0 : 0.04,
      onComplete: () => setVeiled(success),
    });
    return () => {
      merge.stop();
      check.stop();
    };
  }, [status, reduce, openMv, checkMv]);

  useLayoutEffect(() => {
    if (status !== "error") return;
    const filled = slotsRef.current
      .map((char, index) => (char ? index : -1))
      .filter((index) => index >= 0)
      .reverse();
    if (!filled.length) return;
    draining.current = true;
    const { reduce: shouldReduce, cascade: gapDelay, settle: settleTime } =
      live.current;
    const hold = shouldReduce ? 300 : 180;
    if (!shouldReduce) {
      animate(shake, [0, -4, 3, -2, 1, 0], {
        duration: 0.28,
        ease: "easeInOut",
      });
      filled.forEach((index, position) =>
        drive(index, 0, hold + position * gapDelay)
      );
    }
    jumpActive(0);
    const timer = window.setTimeout(() => {
      draining.current = false;
      filled.forEach((index) => mvs[index].jump(0));
      commit(Array.from({ length }, () => ""));
    }, hold + (shouldReduce ? 0 : (filled.length - 1) * gapDelay + settleTime * 1000));
    return () => {
      clearTimeout(timer);
      shake.jump(0);
      if (!draining.current) return;
      draining.current = false;
      mvs.forEach((mv, index) =>
        mv.jump(slotsRef.current[index] ? 1 : 0)
      );
    };
  }, [status, length, drive, jumpActive, mvs, commit, shake]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    if (status === "idle" && previousStatusRef.current === "error") {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 260);
      previousStatusRef.current = status;
      return () => window.clearTimeout(timer);
    }
    previousStatusRef.current = status;
  }, [status]);

  const view =
    slots.length === length
      ? slots
      : Array.from({ length }, (_, index) => slots[index] ?? "");
  const editing = focused && !busy && !veiled && status === "idle";
  const showCaret = caret && editing && !view[active];

  return (
    <motion.div
      className={`code-slots${className ? ` ${className}` : ""}`}
      data-focused={editing ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      style={{
        width: length * pitch - gap + 10,
        x: shake,
        "--cs-accent": accentColor,
        "--cs-ink": inkColor,
        "--cs-slot": slotColor,
        "--cs-digit": digitColor,
        "--cs-danger": dangerColor,
        "--cs-height": `${height}px`,
        "--cs-gap": `${gap}px`,
        "--cs-radius": `${Math.min(radius, slotSize / 2)}px`,
        "--cs-font": `${Math.round(slotSize * 0.5)}px`,
      } as unknown as CSSProperties}
    >
      <div
        ref={rowRef}
        className="code-slots__row"
        data-status={status}
        data-disabled={disabled ? "" : undefined}
        onMouseDown={onRowMouseDown}
      >
        <input
          ref={inputRef}
          className="code-slots__input"
          type={mask ? "password" : "text"}
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]*"
          value={view.join("")}
          aria-label={ariaLabel}
          aria-invalid={status === "error"}
          aria-describedby={`${uid}-count`}
          disabled={disabled}
          readOnly={status === "success" || isFull(view)}
          onKeyDown={onKeyDown}
          onPaste={onPaste}
          onChange={onInput}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        <motion.div
          className="code-slots__cells"
          style={{ opacity: cellsOpacity, gap: cellGap }}
        >
          {view.map((char, index) => (
            <CodeSlot
              key={index}
              mv={mvs[index]}
              merge={openMv}
              delay={(0.28 * index) / Math.max(length - 1, 1)}
              char={mask && char ? "•" : char}
              active={editing && index === active}
              rise={rise}
              sink={Math.round(height * 0.36)}
            />
          ))}
        </motion.div>
        <motion.span
          className="code-slots__wash"
          aria-hidden="true"
          style={{ opacity: openMv }}
        >
          <motion.span
            className="code-slots__check"
            style={{ transform: checkTransform, opacity: checkOpacity }}
          >
            <HugeiconsIcon
              icon={Tick02Icon}
              size={Math.round(slotSize * 0.6)}
              strokeWidth={2.2}
            />
          </motion.span>
        </motion.span>
        <motion.span
          className="code-slots__caret"
          aria-hidden="true"
          data-show={showCaret ? "" : undefined}
          style={{ left: caretLeft }}
        >
          <span key={active} className="code-slots__caret-line" />
        </motion.span>
      </div>
      <span id={`${uid}-count`} className="code-slots__sr" aria-live="polite">
        {status === "success"
          ? "Code accepted"
          : status === "error"
            ? "Code rejected. Try again."
            : `${view.filter(Boolean).length} of ${length} digits entered`}
      </span>
    </motion.div>
  );
}

function CodeSlot({
  mv,
  merge,
  delay,
  char,
  active,
  rise,
  sink,
}: {
  mv: MotionValue<number>;
  merge: MotionValue<number>;
  delay: number;
  char: string;
  active: boolean;
  rise: number;
  sink: number;
}) {
  const drop = useTransform(
    () => clamp01((merge.get() - delay) / (1 - delay))
  );
  const lift = useTransform(
    () =>
      `translateY(${(1 - mv.get()) * rise + drop.get() * sink}px)`
  );
  const ink = useTransform(
    () => clamp01(mv.get()) * (1 - clamp01(drop.get() / SINK_FADE))
  );
  return (
    <span
      className="code-slots__slot"
      data-active={active ? "" : undefined}
      data-filled={char && !active ? "" : undefined}
      aria-hidden="true"
    >
      {!active && !char && <span className="code-slots__dash" />}
      {char ? (
        <motion.span
          key={char}
          className="code-slots__digit"
          style={{ transform: lift, opacity: ink }}
        >
          {char}
        </motion.span>
      ) : null}
    </span>
  );
}
