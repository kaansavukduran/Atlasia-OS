import {
  createElement,
  BookOpen,
  FlaskConical,
  History,
  LibraryBig,
  Search,
  Settings,
  PanelLeft,
  List,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ArrowLeft,
  Bookmark,
  StickyNote,
  MousePointerClick,
  RotateCcw,
  Shuffle,
  Maximize,
  Minimize,
  Trash2,
  Terminal,
  SquareTerminal,
  Cpu,
  X,
  Play,
  Pause,
  StepForward,
  Undo2,
  Download,
  Upload,
  ExternalLink,
  ArrowUpRight,
  MemoryStick,
  CircuitBoard,
  Binary,
  Copy,
  FolderOpen,
  Lightbulb,
  Plus,
  Minus,
  CodeXml,
  Save,
  Clock3,
  Menu,
  Activity,
  Layers,
  Volume2,
  VolumeX,
  Hand,
  Pointer,
  Footprints,
  Sigma,
} from "lucide";
const icons = {
  BookOpen,
  FlaskConical,
  History,
  LibraryBig,
  Search,
  Settings,
  PanelLeft,
  List,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ArrowLeft,
  Bookmark,
  StickyNote,
  MousePointerClick,
  RotateCcw,
  Shuffle,
  Maximize,
  Minimize,
  Trash2,
  Terminal,
  SquareTerminal,
  Cpu,
  X,
  Play,
  Pause,
  StepForward,
  Undo2,
  Download,
  Upload,
  ExternalLink,
  ArrowUpRight,
  MemoryStick,
  CircuitBoard,
  Binary,
  Copy,
  FolderOpen,
  Lightbulb,
  Plus,
  Minus,
  CodeXml,
  Save,
  Clock3,
  Menu,
  Activity,
  Layers,
  Volume2,
  VolumeX,
  Hand,
  Pointer,
  Footprints,
  Sigma,
};
export type Icon = keyof typeof icons;
export const icon = (name: Icon) =>
  createElement(icons[name], {
    width: 18,
    height: 18,
    "stroke-width": 1.8,
    "aria-hidden": "true",
  }).outerHTML;
export const esc = (s: unknown) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export const btn = (a: string, i: Icon, t: string, show = false, cls = "") =>
  '<button type="button" class="' +
  cls +
  '" data-a="' +
  a +
  '" aria-label="' +
  esc(t) +
  '" title="' +
  esc(t) +
  '">' +
  icon(i) +
  (show ? "<span>" + esc(t) + "</span>" : "") +
  "</button>";
export const q = (s: string) => document.querySelector<HTMLElement>(s)!;
export const pad = (x: number) => String(x).padStart(2, "0");
export const seq = (n: number) => Array.from({ length: n }, (_, j) => j);
