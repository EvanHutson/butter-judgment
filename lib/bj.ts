// Typed-as-any bridge to the plain-JS recipe engine (data, maths, drawings, method text).
import * as D from './data.js';
import * as E from './engine.js';
import * as G from './draw.js';
import * as C from './ctx.js';
const d = D as any, e = E as any, g = G as any, c = C as any;
export const R: Record<string, any> = d.R, AX: Record<string, any> = d.AX, SW: Record<string, any[]> = d.SW, GLABEL: Record<string, string> = d.GLABEL,
  PANTRY: Record<string, any> = d.PANTRY, OVEN: any[] = d.OVEN, OVENHUB: Record<string, string> = d.OVENHUB, FIX: Record<string, any[]> = d.FIX, QUIPS: string[] = d.QUIPS, CATS: Record<string, string> = d.CATS, HOME: Record<string, string[]> = d.HOME, ING: Record<string, any> = d.ING;
export const calc: (id: string, s: any) => any = e.calc, lines: (c: any) => any[] = e.lines, normalize: (id: string, s: any) => any = e.normalize,
  setUnits: (u: string, noScale?: boolean) => void = e.setUnits, swapFor: (g: string, c: any) => any = e.swapFor, groupPresent: (g: string, c: any) => boolean = e.groupPresent,
  tempTxt: (t: any) => string = e.tempTxt, tempShort: (t: any) => string = e.tempShort, metricTemps: (t: string) => string = e.metricTemps, fmtMin: (m: number) => string = e.fmtMin, AXW: (ax: string[], v: number) => string = e.AXW,
  setupTags: (c: any) => string[] = e.setupTags, swSig: (c: any) => string = e.swSig, swapCount: (c: any) => number = e.swapCount,
  DIETS: Record<string, { l: string; groups: Record<string, string[]> }> = e.DIETS, dietSw: (c: any, k: string) => { sw: Record<string, string>; missing: string[]; possible: boolean } = e.dietSw, dietOn: (c: any, k: string) => boolean = e.dietOn, SUGARS: string[] = e.SUGARS;
export const DRAW: Record<string, (st: any, s: any, r: any) => string> = g.DRAW;
export const H1: Record<string, string> = c.H1, buildCtx: (id: string, c: any, u: string) => any = c.buildCtx, activeSwaps: (c: any) => any[] = c.activeSwaps,
  allergens: (c: any) => string = c.allergens, pantryFor: (c: any) => string[] = c.pantryFor;
import * as GR from './gear.js';
const gr = GR as any;
export const GEAR: Record<string, any> = gr.GEAR, gearGroups: (id: string, style?: string) => { k: string; l: string; opts: { k: string; l: string; rec: boolean }[] }[] = gr.gearGroups, applyGear: any = gr.applyGear, gearSteps: (st: string[][], G: any) => string[][] = gr.gearSteps;
import * as SZ from './size.js';
const sz = SZ as any;
export const dialFor: (id: string, style: string) => any = sz.dialFor, sizeSet: (id: string, style: string) => Record<string, any> = sz.sizeSet, nearestKey: (D: any, v: number) => string = sz.nearestKey,
  drawBatch: (id: string, c: any, units: string) => { svg: string; h: number; cap: string; more: number } | null = sz.drawBatch, sizeAt: (id: string, s: any) => any = sz.sizeAt;
